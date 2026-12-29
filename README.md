# GPUCheck playground

Open index.html directly for the standalone JavaScript version. No dependencies or account needed. Select a node to simulate its loss. The cost test retires one node, then checks every further single-node loss. All rates are illustrative.

## GitHub Pages
In [Pages settings](https://github.com/DattDixit/gpucheck-web/settings/pages), choose GitHub Actions as the source. Run Deploy GPUCheck under Actions if the initial run occurred before Pages was enabled. Subsequent pushes to main deploy automatically.

The workflow tests the C++ model, builds WebAssembly, and compares its results with the JavaScript fallback before deploying. Only the website and the compiled module are included in the Pages artifact.

For static hosting without Actions, deploy index.html alone. Run node test.cjs for sample cases and g++ -O2 -DTEST planner.cpp -o /tmp/check && /tmp/check for the native solver.

This is an independent demonstration of two compatibility classes, one GPU per replica. No cluster connection, inference measurements, scheduling constraints or recovery guarantee. The hero drawing is a fixed illustration.
