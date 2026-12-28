"""Packs PNG files into one .ico with PNG entries. Usage: ico.py out.ico a.png b.png ..."""

import struct
import sys
from pathlib import Path


def png_size(data: bytes) -> tuple[int, int]:
    width, height = struct.unpack(">II", data[16:24])
    return width, height


def main() -> None:
    out, *inputs = sys.argv[1:]
    images = [Path(p).read_bytes() for p in inputs]
    header = struct.pack("<HHH", 0, 1, len(images))
    offset = len(header) + 16 * len(images)
    entries = b""
    for data in images:
        width, height = png_size(data)
        # A width or height byte of 0 means 256.
        entry = struct.pack(
            "<BBBBHHII", width % 256, height % 256, 0, 0, 1, 32, len(data), offset
        )
        entries += entry
        offset += len(data)
    Path(out).write_bytes(header + entries + b"".join(images))


if __name__ == "__main__":
    main()
