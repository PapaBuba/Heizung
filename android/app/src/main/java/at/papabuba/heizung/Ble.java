package at.papabuba.heizung;

import android.Manifest;
import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothGatt;
import android.bluetooth.BluetoothGattCallback;
import android.bluetooth.BluetoothGattCharacteristic;
import android.bluetooth.BluetoothGattService;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothProfile;
import android.bluetooth.le.BluetoothLeScanner;
import android.bluetooth.le.ScanCallback;
import android.bluetooth.le.ScanResult;
import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Bluetooth fuer die LED-Steuerungen. Nur zwei bekannte Typen werden beschrieben:
 * "elk" (App duoCo Strip, Dienst FFF0/FFF3) und "bx" (BanlanX SP6xxE, Dienst FFE0/FFE1).
 * Die Befehle selbst stehen in app.js. Alles laeuft im Haupt-Thread.
 */
class Ble {
    static final int PERM = 31;
    private final Activity act;
    private final WebView web;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Map<String, Link> links = new HashMap<>();
    private Runnable pending;
    private Runnable denied;
    private boolean scanning;

    Ble(Activity a, WebView w) {
        act = a;
        web = w;
    }

    /* ---------- Aufrufe aus app.js ---------- */

    @JavascriptInterface
    public void scan() {
        h.post(() -> withPermission(this::startScan, () -> scanDone(new JSONArray(), "Bluetooth-Zugriff wurde nicht erlaubt.")));
    }

    /** hex: Befehle als Hex-Text, durch Komma getrennt. */
    @JavascriptInterface
    public void send(final int id, final String address, final String type, final String hex) {
        h.post(() -> withPermission(() -> doSend(id, address, type, hex), () -> done(id, "Bluetooth-Zugriff wurde nicht erlaubt.")));
    }

    /* ---------- Rechte ---------- */

    private String[] perms() {
        if (Build.VERSION.SDK_INT >= 31) {
            return new String[]{Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT};
        }
        return new String[]{Manifest.permission.ACCESS_FINE_LOCATION};
    }

    private void withPermission(Runnable ok, Runnable no) {
        for (String p : perms()) {
            if (act.checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) {
                if (pending != null) {
                    no.run();
                    return;
                }
                pending = ok;
                denied = no;
                act.requestPermissions(perms(), PERM);
                return;
            }
        }
        ok.run();
    }

    void onPermission(int[] results) {
        boolean all = results.length > 0;
        for (int r : results) all &= r == PackageManager.PERMISSION_GRANTED;
        Runnable next = all ? pending : denied;
        pending = null;
        denied = null;
        if (next != null) next.run();
    }

    private BluetoothAdapter adapter() {
        BluetoothManager m = (BluetoothManager) act.getSystemService(Context.BLUETOOTH_SERVICE);
        BluetoothAdapter a = m == null ? null : m.getAdapter();
        return a != null && a.isEnabled() ? a : null;
    }

    /* ---------- Suchen ---------- */

    private void startScan() {
        if (scanning) return;
        BluetoothAdapter a = adapter();
        final BluetoothLeScanner sc = a == null ? null : a.getBluetoothLeScanner();
        if (sc == null) {
            scanDone(new JSONArray(), "Bitte Bluetooth am Handy einschalten.");
            return;
        }
        final Map<String, JSONObject> found = new LinkedHashMap<>();
        final ScanCallback cb = new ScanCallback() {
            @Override
            public void onScanResult(int callbackType, ScanResult r) {
                if (r.getScanRecord() == null) return;
                String name = r.getScanRecord().getDeviceName();
                String up = name == null ? "" : name.toUpperCase(java.util.Locale.ROOT);
                String type = null;
                if (up.startsWith("ELK-") || up.startsWith("MELK") || up.startsWith("LEDBLE")) type = "elk";
                else if (up.startsWith("SP5") || up.startsWith("SP6") || r.getScanRecord().getManufacturerSpecificData(0x5053) != null) type = "bx";
                if (type == null) return;
                String addr = r.getDevice().getAddress();
                try {
                    found.put(addr, new JSONObject().put("a", addr).put("n", name == null ? "LED" : name).put("t", type).put("r", r.getRssi()));
                } catch (JSONException ignored) {
                }
            }
        };
        try {
            sc.startScan(cb);
        } catch (SecurityException e) {
            scanDone(new JSONArray(), "Bluetooth-Zugriff fehlt.");
            return;
        }
        scanning = true;
        h.postDelayed(() -> {
            scanning = false;
            try {
                sc.stopScan(cb);
            } catch (Exception ignored) {
            }
            scanDone(new JSONArray(found.values()), "");
        }, 7000);
    }

    private void scanDone(JSONArray list, String err) {
        js("window.__hzBle&&window.__hzBle.found(" + list.toString() + "," + JSONObject.quote(err) + ")");
    }

    /* ---------- Senden ---------- */

    private void done(int id, String err) {
        js("window.__hzBle&&window.__hzBle.done(" + id + "," + JSONObject.quote(err) + ")");
    }

    private void js(String code) {
        web.evaluateJavascript(code, null);
    }

    private void doSend(int id, String address, String type, String hex) {
        BluetoothAdapter a = adapter();
        if (a == null) {
            done(id, "Bitte Bluetooth am Handy einschalten.");
            return;
        }
        if (!("elk".equals(type) || "bx".equals(type)) || !BluetoothAdapter.checkBluetoothAddress(address)) {
            done(id, "Unbekannte LED.");
            return;
        }
        List<byte[]> cmds = new ArrayList<>();
        try {
            for (String c : hex.split(",")) {
                byte[] b = new byte[c.length() / 2];
                for (int i = 0; i < b.length; i++) b[i] = (byte) Integer.parseInt(c.substring(2 * i, 2 * i + 2), 16);
                if (b.length > 0 && b.length <= 20) cmds.add(b);
            }
        } catch (RuntimeException e) {
            done(id, "Ungültiger Befehl.");
            return;
        }
        Link l = links.get(address);
        if (l == null) {
            l = new Link(address, type);
            links.put(address, l);
            l.queue.add(new Job(id, cmds));
            l.connect(a.getRemoteDevice(address));
        } else {
            l.queue.add(new Job(id, cmds));
            if (l.ch != null && !l.writing) l.next();
        }
    }

    void close() {
        for (Link l : new ArrayList<>(links.values())) l.end("Verbindung beendet.");
    }

    private static UUID uuid(String s) {
        return UUID.fromString("0000" + s + "-0000-1000-8000-00805f9b34fb");
    }

    private static class Job {
        final int id;
        final LinkedList<byte[]> cmds;

        Job(int id, List<byte[]> c) {
            this.id = id;
            cmds = new LinkedList<>(c);
        }
    }

    /** Eine Verbindung. Bleibt 8 s offen, danach ist die LED wieder frei fuer andere Apps. */
    private class Link extends BluetoothGattCallback {
        final String address;
        final String type;
        final LinkedList<Job> queue = new LinkedList<>();
        BluetoothGatt gatt;
        BluetoothGattCharacteristic ch;
        boolean writing;
        boolean ended;
        final Runnable timeout = () -> end("LED nicht erreichbar. Ist sie in der Nähe, hat sie Strom und sind die anderen LED-Apps geschlossen?");
        final Runnable idle = () -> end("");

        Link(String address, String type) {
            this.address = address;
            this.type = type;
        }

        void connect(BluetoothDevice d) {
            h.postDelayed(timeout, 10000);
            try {
                gatt = d.connectGatt(act, false, this, BluetoothDevice.TRANSPORT_LE);
            } catch (SecurityException e) {
                end("Bluetooth-Zugriff fehlt.");
            }
        }

        void end(String err) {
            if (ended) return;
            ended = true;
            h.removeCallbacks(timeout);
            h.removeCallbacks(idle);
            links.remove(address);
            try {
                if (gatt != null) {
                    gatt.disconnect();
                    gatt.close();
                }
            } catch (SecurityException ignored) {
            }
            for (Job j : queue) done(j.id, err.isEmpty() ? "Verbindung beendet." : err);
            queue.clear();
        }

        @Override
        public void onConnectionStateChange(BluetoothGatt g, int status, int state) {
            h.post(() -> {
                if (ended) return;
                if (status == BluetoothGatt.GATT_SUCCESS && state == BluetoothProfile.STATE_CONNECTED) {
                    try {
                        g.discoverServices();
                    } catch (SecurityException e) {
                        end("Bluetooth-Zugriff fehlt.");
                    }
                } else if (state == BluetoothProfile.STATE_DISCONNECTED) {
                    end("Verbindung zur LED abgebrochen. Bitte noch einmal versuchen.");
                }
            });
        }

        @Override
        public void onServicesDiscovered(BluetoothGatt g, int status) {
            h.post(() -> {
                if (ended) return;
                boolean elk = "elk".equals(type);
                BluetoothGattService s = g.getService(uuid(elk ? "fff0" : "ffe0"));
                ch = s == null ? null : s.getCharacteristic(uuid(elk ? "fff3" : "ffe1"));
                if (ch == null) {
                    end("Diese LED versteht die Befehle nicht.");
                    return;
                }
                h.removeCallbacks(timeout);
                next();
            });
        }

        @Override
        public void onCharacteristicWrite(BluetoothGatt g, BluetoothGattCharacteristic c, int status) {
            h.postDelayed(() -> {
                if (ended) return;
                h.removeCallbacks(timeout);
                writing = false;
                if (status != BluetoothGatt.GATT_SUCCESS) {
                    end("Die LED hat den Befehl abgelehnt.");
                    return;
                }
                next();
            }, 60);
        }

        @SuppressWarnings("deprecation")
        void next() {
            h.removeCallbacks(idle);
            while (!queue.isEmpty() && queue.getFirst().cmds.isEmpty()) done(queue.removeFirst().id, "");
            if (queue.isEmpty()) {
                h.postDelayed(idle, 8000);
                return;
            }
            byte[] b = queue.getFirst().cmds.removeFirst();
            // BanlanX verlangt eine Bestaetigung, sonst wird der Befehl ignoriert.
            boolean ack = (ch.getProperties() & BluetoothGattCharacteristic.PROPERTY_WRITE) != 0;
            ch.setWriteType(ack ? BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT : BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE);
            ch.setValue(b);
            writing = true;
            h.postDelayed(timeout, 5000);
            try {
                if (!gatt.writeCharacteristic(ch)) end("Senden hat nicht geklappt. Bitte noch einmal versuchen.");
            } catch (SecurityException e) {
                end("Bluetooth-Zugriff fehlt.");
            }
        }
    }
}
