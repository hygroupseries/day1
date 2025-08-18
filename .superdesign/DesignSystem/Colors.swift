
import SwiftUI

/// Extension to provide the CalcDesign color system.
public extension Color {
    /// Namespace for the Calculator Design System colors.
    enum CalcDesign {
        /// The primary background color of the calculator view.
        /// From: `bg-black`
        public static let background = Color.black

        /// The primary color for text, such as the main display digits.
        /// From: `text-white`
        public static let primaryText = Color.white

        /// The secondary color for less prominent text, like the history display.
        /// From: `text-gray-400`
        public static let secondaryText = Color.white.opacity(0.7)

        /// The background color for digit buttons (0-9, .).
        /// From: `bg-gray-700`
        public static let digitButtonBackground = Color(red: 55/255, green: 55/255, blue: 55/255)

        /// The text color for digit buttons.
        public static let digitButtonForeground = Color.white
        
        /// The background color for function buttons (AC, C, %).
        /// From: `bg-gray-300`
        public static let functionButtonBackground = Color(red: 165/255, green: 165/255, blue: 165/255)

        /// The text color for function buttons.
        public static let functionButtonForeground = Color.black

        /// The background color for operator buttons (+, -, *, /).
        /// From: `bg-yellow-500`
        public static let operatorButtonBackground = Color(red: 255/255, green: 159/255, blue: 10/255)

        /// The text color for operator buttons.
        public static let operatorButtonForeground = Color.white
    }
}
