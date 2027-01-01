package at.papabuba.heizung;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.View;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

public class MainActivity extends Activity {
    static final String PANEL = "http://192.168.1.199/panel/";
    static final String BOOT = "(function(){if(window.__hz2||window.__hzBoot)return;window.__hzBoot=1;"
            + "var u='https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js';"
            + "function tag(){var s=document.createElement('script');s.src=u;document.body.appendChild(s);}"
            + "fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.text();})"
            + ".then(function(t){var s=document.createElement('script');s.textContent=t;document.body.appendChild(s);})"
            + ".catch(tag);})()";
    static final String BACK = "(function(){var e=document.querySelector('#hz2-ed.open #hz2-cx');if(e){e.click();return 1;}"
            + "var b=document.querySelector('#hz2 [data-a=back]');"
            + "if(b&&document.documentElement.classList.contains('hz2-on')){b.click();return 1;}return 0;})()";
    static final int BG = 0xFFEEF2F9;

    WebView web;
    Ble ble;
    TextView cover;
    ValueCallback<Uri[]> fileCb;
    final Handler handler = new Handler(Looper.getMainLooper());
    boolean failed = false;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(BG);
        getWindow().setNavigationBarColor(BG);
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);

        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(BG);
        cover = new TextView(this);
        cover.setBackgroundColor(BG);
        cover.setTextColor(0xFF1B1C1F);
        cover.setTextSize(20);
        cover.setGravity(Gravity.CENTER);
        cover.setPadding(48, 48, 48, 48);
        cover.setText("Heizung wird geladen ...");
        cover.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (failed) {
                    failed = false;
                    cover.setText("Heizung wird geladen ...");
                    web.loadUrl(PANEL);
                }
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        root.addView(cover, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setTextZoom(100);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);

        ble = new Ble(this, web);
        web.addJavascriptInterface(ble, "HzBle");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) {
                if (url != null && url.startsWith("http://192.168.1.199/panel")) {
                    v.evaluateJavascript(BOOT, null);
                    waitReady(0);
                }
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) {
                    failed = true;
                    cover.setVisibility(View.VISIBLE);
                    cover.setText("Heizung nicht erreichbar.\nBist du im Heim-WLAN?\n\nZum Neuladen hier tippen");
                }
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                recreate();
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try {
                    startActivityForResult(p.createIntent(), 7);
                } catch (Exception e) {
                    fileCb = null;
                    return false;
                }
                return true;
            }
        });

        web.loadUrl(PANEL);
    }

    void waitReady(final int n) {
        web.evaluateJavascript("!!(window.__hz2&&document.getElementById('hz2'))", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if ("true".equals(v) || n >= 60) {
                    if (!failed) cover.setVisibility(View.GONE);
                } else {
                    handler.postDelayed(new Runnable() {
                        @Override
                        public void run() {
                            waitReady(n + 1);
                        }
                    }, 250);
                }
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] permissions, int[] results) {
        if (req == Ble.PERM) ble.onPermission(results);
    }

    @Override
    protected void onDestroy() {
        ble.close();
        super.onDestroy();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 7 && fileCb != null) {
            fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
            fileCb = null;
        } else {
            super.onActivityResult(req, res, data);
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript(BACK, new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"1".equals(v)) moveTaskToBack(true);
            }
        });
    }
}
