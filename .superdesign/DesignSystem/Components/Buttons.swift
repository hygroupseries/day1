
import SwiftUI

/// Defines the visual style of a calculator button.
public enum CalcButtonStyle {
    case digit
    case function
    case op
    case opSelected
}

/// A custom button style that scales the button down on press.
/// From: `.btn:active { @apply transform scale-90; }`
private struct ScaleDownButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.9 : 1.0)
            .animation(.easeInOut(duration: 0.15), value: configuration.isPressed)
    }
}

/// The main button component for the calculator.
public struct CalcButton: View {
    let title: String
    let style: CalcButtonStyle
    var isWide: Bool = false
    let action: () -> Void

    public init(title: String, style: CalcButtonStyle, isWide: Bool = false, action: @escaping () -> Void) {
        self.title = title
        self.style = style
        self.isWide = isWide
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            Text(title)
                .font(.CalcDesign.button)
                .frame(
                    width: buttonWidth,
                    height: 80
                )
                .foregroundColor(foregroundColor)
                .background(backgroundColor)
                .clipShape(Capsule())
        }
        .buttonStyle(ScaleDownButtonStyle())
    }
    
    private var backgroundColor: Color {
        switch style {
        case .digit:
            return .CalcDesign.digitButtonBackground
        case .function:
            return .CalcDesign.functionButtonBackground
        case .op:
            return .CalcDesign.operatorButtonBackground
        case .opSelected:
            return .CalcDesign.primaryText
        }
    }
    
    private var foregroundColor: Color {
        switch style {
        case .digit:
            return .CalcDesign.digitButtonForeground
        case .function:
            return .CalcDesign.functionButtonForeground
        case .op:
            return .CalcDesign.operatorButtonForeground
        case .opSelected:
            return .CalcDesign.operatorButtonBackground
        }
    }
    
    private var buttonWidth: CGFloat {
        let spacing = CalcDesignSpacing.s
        let totalWidth = isWide ? (80 * 2 + spacing) : 80
        return totalWidth
    }
}
