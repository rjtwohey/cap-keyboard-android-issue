## Setup project

> [!NOTE]
> Use latest node version of 20 or 24

Please run following command to setup the Android test app

```shell
npm run setup:android
```

## Issue description

Since new Android Edge to Edge the behavior of the webview is different. The statusbar and Android OS navigation bar is laying over the Ionic Webview.
This issue has been solved within the latest Capacitor update with the `adjustMarginsForEdgeToEdge` property in the `capacitor.config.ts`. This works fine for the statusbar and navigation bar.

Unfortunately, there is another bug where the webview is not properly resized when the OS Keyboard shows up. This was 'fixed' with the introduction of the property `resizeOnFullScreen` which made a workaround for this. Without this property (or setting it to `false`) will keep the webview fully stretched height. With the setting to `true` the webview will shrink. But the Android OS tools above the keyboard are still hiding a part of the input.

## Issue screenshots

### Keyboard Up

![Keyboard Up](keyboard-up.png)

### Keyboard Down

![Keyboard Down](keyboard-down.png)
