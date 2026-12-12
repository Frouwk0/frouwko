// swift-tools-version: 5.9

// Dit bestand beschrijft de app voor Swift Playgrounds. Niet nodig om te wijzigen,
// behalve eventueel bundleIdentifier (moet gelijk zijn aan App Store Connect).

import PackageDescription
import AppleProductTypes

let package = Package(
    name: "PencilPrix",
    platforms: [
        .iOS("17.0")
    ],
    products: [
        .iOSApplication(
            name: "Pencil Prix",
            targets: ["AppModule"],
            bundleIdentifier: "com.frouwko.ruitjesrace",
            displayVersion: "0.1.7",
            bundleVersion: "7",
            appIcon: .asset("AppIcon"),
            accentColor: .presetColor(.red),
            supportedDeviceFamilies: [
                .pad,
                .phone
            ],
            supportedInterfaceOrientations: [
                .portrait,
                .landscapeRight,
                .landscapeLeft,
                .portraitUpsideDown(.when(deviceFamilies: [.pad]))
            ]
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule",
            path: ".",
            resources: [
                .copy("www")
            ]
        )
    ]
)
