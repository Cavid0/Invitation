import Foundation
import Vision
import AppKit

for path in CommandLine.arguments.dropFirst() {
    guard let img = NSImage(contentsOfFile: path),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
    let req = VNClassifyImageRequest { request, _ in
        let results = (request.results as? [VNClassificationObservation])?.prefix(4) ?? []
        let labels = results.filter { $0.confidence > 0.04 }.map { "\($0.identifier):\(String(format: "%.2f", $0.confidence))" }
        print("\(URL(fileURLWithPath: path).lastPathComponent) :: \(labels.joined(separator: ", "))")
    }
    try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
}
