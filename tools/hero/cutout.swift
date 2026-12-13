import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins
import AppKit

// Cut a person out of a photo with Apple Vision (macOS 14+).
// build:  swiftc -O tools/hero/cutout.swift -o /tmp/cutout
// usage:  /tmp/cutout <photo> <out-rgba.png> <out-mask.png>
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1])
guard let ci = CIImage(contentsOf: inURL) else { fatalError("cannot read") }
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { fatalError("no subject found") }
let maskPB = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
let mask = CIImage(cvPixelBuffer: maskPB)
let ctx = CIContext()
let blend = CIFilter.blendWithMask()
blend.inputImage = ci
blend.backgroundImage = CIImage.empty()
blend.maskImage = mask
let out = blend.outputImage!
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
try ctx.writePNGRepresentation(of: out, to: URL(fileURLWithPath: args[2]), format: .RGBA8, colorSpace: cs)
try ctx.writePNGRepresentation(of: mask, to: URL(fileURLWithPath: args[3]), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
print("ok", obs.allInstances.count, "instance(s)")
