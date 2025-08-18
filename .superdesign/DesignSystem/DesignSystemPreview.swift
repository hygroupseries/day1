
import SwiftUI

struct DesignSystemPreview: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: CalcDesignSpacing.xl) {
                
                Text("CalcDesign System")
                    .font(.largeTitle)
                    .fontWeight(.bold)
                    .padding(.bottom, CalcDesignSpacing.m)

                // MARK: - Colors
                VStack(alignment: .leading, spacing: CalcDesignSpacing.s) {
                    Text("Colors").font(.title2).fontWeight(.semibold)
                    ColorRow(name: "background", color: .CalcDesign.background)
                    ColorRow(name: "primaryText", color: .CalcDesign.primaryText)
                    ColorRow(name: "secondaryText", color: .CalcDesign.secondaryText)
                    ColorRow(name: "digitButtonBackground", color: .CalcDesign.digitButtonBackground)
                    ColorRow(name: "functionButtonBackground", color: .CalcDesign.functionButtonBackground)
                    ColorRow(name: "operatorButtonBackground", color: .CalcDesign.operatorButtonBackground)
                }
                
                // MARK: - Typography
                VStack(alignment: .leading, spacing: CalcDesignSpacing.s) {
                    Text("Typography").font(.title2).fontWeight(.semibold)
                    Text("Title: The quick brown fox", font: .CalcDesign.title)
                    Text("Headline: The quick brown fox", font: .CalcDesign.headline)
                    Text("Button: The quick brown fox", font: .CalcDesign.button)
                    Text("Body: The quick brown fox", font: .CalcDesign.body)
                    Text("Caption: The quick brown fox", font: .CalcDesign.caption)
                }
                .foregroundColor(.CalcDesign.primaryText)


                // MARK: - Spacing
                VStack(alignment: .leading, spacing: CalcDesignSpacing.s) {
                    Text("Spacing").font(.title2).fontWeight(.semibold)
                    SpacingRow(name: "xxs", value: CalcDesignSpacing.xxs)
                    SpacingRow(name: "xs", value: CalcDesignSpacing.xs)
                    SpacingRow(name: "s", value: CalcDesignSpacing.s)
                    SpacingRow(name: "m", value: CalcDesignSpacing.m)
                    SpacingRow(name: "l", value: CalcDesignSpacing.l)
                    SpacingRow(name: "xl", value: CalcDesignSpacing.xl)
                }

                // MARK: - Shadows
                VStack(alignment: .leading, spacing: CalcDesignSpacing.m) {
                    Text("Shadows").font(.title2).fontWeight(.semibold)
                    HStack(spacing: CalcDesignSpacing.l) {
                        ShadowBox(name: "Small", style: .small)
                        ShadowBox(name: "Medium", style: .medium)
                        ShadowBox(name: "Large", style: .large)
                    }
                }
                
                // MARK: - Buttons
                VStack(alignment: .leading, spacing: CalcDesignSpacing.s) {
                    Text("Buttons").font(.title2).fontWeight(.semibold)
                    HStack {
                        CalcButton(title: "AC", style: .function) {}
                        CalcButton(title: "7", style: .digit) {}
                        CalcButton(title: "+", style: .op) {}
                        CalcButton(title: "=", style: .opSelected) {}
                    }
                    CalcButton(title: "0", style: .digit, isWide: true) {}
                }

            }
            .padding(CalcDesignSpacing.l)
        }
        .background(Color.CalcDesign.background)
        .preferredColorScheme(.dark)
    }
}

// MARK: - Preview Helper Views
private struct ColorRow: View {
    let name: String
    let color: Color
    
    var body: some View {
        HStack {
            RoundedRectangle(cornerRadius: 8)
                .fill(color)
                .frame(width: 50, height: 50)
                .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.white.opacity(0.5)))
            Text(name).font(.CalcDesign.body).foregroundColor(.CalcDesign.primaryText)
        }
    }
}

private struct SpacingRow: View {
    let name: String
    let value: CGFloat
    
    var body: some View {
        HStack {
            Color.CalcDesign.operatorButtonBackground
                .frame(width: value, height: 30)
            Text("\(name) = \(Int(value))pt").font(.CalcDesign.body).foregroundColor(.CalcDesign.primaryText)
        }
    }
}

private struct ShadowBox: View {
    let name: String
    let style: CalcDesignShadowStyle
    
    var body: some View {
        VStack {
            RoundedRectangle(cornerRadius: 12)
                .fill(Color.CalcDesign.digitButtonBackground)
                .frame(width: 80, height: 80)
                .shadow(style)
            Text(name).font(.CalcDesign.caption).foregroundColor(.CalcDesign.primaryText)
        }
    }
}


struct DesignSystemPreview_Previews: PreviewProvider {
    static var previews: some View {
        DesignSystemPreview()
    }
}
