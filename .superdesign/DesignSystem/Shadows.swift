
import SwiftUI

/// A struct to define the properties of a shadow.
public struct CalcDesignShadowStyle {
    let color: Color
    let radius: CGFloat
    let x: CGFloat
    let y: CGFloat
}

/// Namespace for predefined shadow styles in the CalcDesign system.
public enum CalcDesignShadow {
    /// A small, subtle shadow for minor elevation.
    public static let small = CalcDesignShadowStyle(
        color: .black.opacity(0.1), radius: 4, x: 0, y: 2
    )
    
    /// A medium shadow for standard components.
    public static let medium = CalcDesignShadowStyle(
        color: .black.opacity(0.15), radius: 8, x: 0, y: 4
    )
    
    /// A large, diffuse shadow for the main container.
    /// From: `shadow-2xl`
    public static let large = CalcDesignShadowStyle(
        color: .black.opacity(0.25), radius: 25, x: 0, y: 15
    )
}

/// A view modifier to easily apply a `CalcDesignShadowStyle`.
public extension View {
    func shadow(_ style: CalcDesignShadowStyle) -> some View {
        self.shadow(color: style.color, radius: style.radius, x: style.x, y: style.y)
    }
}
