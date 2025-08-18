
import Foundation

/// Enum to provide the CalcDesign spacing system.
public enum CalcDesignSpacing {
    /// 4pt - Extra extra small spacing.
    public static let xxs: CGFloat = 4.0
    
    /// 8pt - Extra small spacing.
    public static let xs: CGFloat = 8.0
    
    /// 12pt - Small spacing, used for button gaps.
    /// From: `gap-3`
    public static let s: CGFloat = 12.0
    
    /// 16pt - Medium spacing.
    public static let m: CGFloat = 16.0
    
    /// 24pt - Large spacing, used for container padding.
    /// From: `p-6`
    public static let l: CGFloat = 24.0
    
    /// 32pt - Extra large spacing, used for display margin.
    /// From: `mb-8`
    public static let xl: CGFloat = 32.0
}
