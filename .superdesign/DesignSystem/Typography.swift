
import SwiftUI

/// Extension to provide the CalcDesign font system.
/// Note: You must add the "Roboto Mono" font files to your Xcode project and Info.plist.
public extension Font {
    /// Namespace for the Calculator Design System fonts.
    enum CalcDesign {
        /// Usage: Main calculator display.
        /// Size: 60pt, Weight: Bold.
        /// From: `text-6xl font-bold`
        public static let title: Font = .custom("RobotoMono-Bold", size: 60)

        /// Usage: History display above the main display.
        /// Size: 30pt, Weight: Regular.
        /// From: `text-3xl`
        public static let headline: Font = .custom("RobotoMono-Regular", size: 30)

        /// Usage: Text on all calculator buttons.
        /// Size: 30pt, Weight: SemiBold.
        /// From: `text-3xl font-semibold`
        public static let button: Font = .custom("RobotoMono-SemiBold", size: 30)

        /// Usage: General purpose body text if needed elsewhere.
        /// Size: 16pt, Weight: Regular.
        public static let body: Font = .custom("RobotoMono-Regular", size: 16)
        
        /// Usage: Small annotations or helper text.
        /// Size: 12pt, Weight: Regular.
        public static let caption: Font = .custom("RobotoMono-Regular", size: 12)
    }
}
