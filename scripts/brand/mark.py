"""Writes the pixel-grid M as SVG files.

The grid is 5×5 and is drawn on a tile of 8 cells, so at 16, 32 and 48 px every cell lands on
whole pixels (2, 4 and 6 px). Usage: mark.py <public dir> <scratch dir>
"""

import sys
from pathlib import Path

GRID = ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"]
TILE = "#f2f2f3"
INK = "#16161a"
FAVICON_SIZE = 256
FAVICON_RADIUS = 48
TOUCH_ICON_SIZE = 180


def cells(cell: int, offset: int, fill: str) -> str:
    rects = []
    for r, row in enumerate(GRID):
        for c, ch in enumerate(row):
            if ch != "X":
                continue
            x = offset + c * cell
            y = offset + r * cell
            rects.append(f'<rect x="{x}" y="{y}" width="{cell}" height="{cell}"/>')
    return f'<g fill="{fill}">{"".join(rects)}</g>'


def tile_svg(size: int, radius: int) -> str:
    cell = size // 8
    offset = (size - cell * 5) // 2
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
        f'shape-rendering="crispEdges" role="img" aria-label="Mikita Himpel">'
        f'<rect width="{size}" height="{size}" rx="{radius}" fill="{TILE}"/>'
        f"{cells(cell, offset, INK)}</svg>\n"
    )


def mark_svg() -> str:
    # The bare M in currentColor, for use on any background.
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 5" shape-rendering="crispEdges" '
        'role="img" aria-label="Mikita Himpel">'
        f'{cells(1, 0, "currentColor")}</svg>\n'
    )


def main() -> None:
    public = Path(sys.argv[1])
    scratch = Path(sys.argv[2])
    (public / "favicon.svg").write_text(tile_svg(FAVICON_SIZE, FAVICON_RADIUS))
    (public / "mark.svg").write_text(mark_svg())
    # iOS rounds the corners of the touch icon itself, so that tile stays square.
    (scratch / "touch.svg").write_text(tile_svg(TOUCH_ICON_SIZE, 0))


if __name__ == "__main__":
    main()
