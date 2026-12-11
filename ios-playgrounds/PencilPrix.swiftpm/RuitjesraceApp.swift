import SwiftUI
import WebKit

// De app is een volledig scherm met het spel (www/index.html), offline.
@main
struct RuitjesraceApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .background(Color(red: 1, green: 0.996, blue: 0.98))
                .statusBarHidden(false)
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()                    // race en records blijven bewaard na afsluiten
        config.mediaTypesRequiringUserActionForPlayback = []    // geluidjes mogen spelen
        config.userContentController.add(context.coordinator, name: "haptic")  // trillen vanuit het spel
        let web = WKWebView(frame: .zero, configuration: config)
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 1, green: 0.996, blue: 0.98, alpha: 1)
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.delegate = context.coordinator   // geen inzoomen van de pagina zelf
        web.allowsBackForwardNavigationGestures = false

        guard let index = Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "www") else {
            return web
        }
        // Taal van het apparaat doorgeven (NL, EN, DE, FR, ES; anders Engels)
        let supported = ["nl", "en", "de", "fr", "es"]
        let lang = Locale.preferredLanguages
            .map { String($0.prefix(2)).lowercased() }
            .first { supported.contains($0) } ?? "en"
        var comps = URLComponents(url: index, resolvingAgainstBaseURL: false)!
        comps.fragment = "lang-" + lang
        web.loadFileURL(comps.url ?? index, allowingReadAccessTo: index.deletingLastPathComponent())
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, UIScrollViewDelegate, WKScriptMessageHandler {
        func viewForZooming(in scrollView: UIScrollView) -> UIView? { nil }

        // Het spel vraagt om een trilling: "move" (licht tikje), "crash" of "finish".
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            switch message.body as? String {
            case "crash":  UINotificationFeedbackGenerator().notificationOccurred(.error)
            case "finish": UINotificationFeedbackGenerator().notificationOccurred(.success)
            default:       UIImpactFeedbackGenerator(style: .light).impactOccurred()
            }
        }
    }
}
