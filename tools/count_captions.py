"""Count a local transcript's English tokens for a selected window. No network access."""
import argparse
import re
from pathlib import Path


def count_rows(text, start, end):
    tokens = []
    for minute, second, caption in re.findall(r"^\[(\d+):(\d\d)\]\s+(.+)$", text, re.M):
        t = 60 * int(minute) + int(second)
        if start <= t < end:
            line = re.sub(r"\[.*?\]", "", caption.lower())
            tokens.extend(re.findall(r"[a-z]+(?:'[a-z]+)*", line))
    return len(tokens), sum(word in {"um", "uh"} for word in tokens)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, help="UTF-8 text with [m:ss] at the start of each row")
    parser.add_argument("start", type=int, help="Start in seconds, inclusive")
    parser.add_argument("end", type=int, help="End in seconds, exclusive")
    args = parser.parse_args()
    if not 0 <= args.start < args.end:
        parser.error("Choose a nonempty window starting at or after zero.")
    print("tokens, um+uh =", count_rows(args.file.read_text(encoding="utf-8-sig"), args.start, args.end))

