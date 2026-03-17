"""Generate 1PassPrint icons: 1Password-style blue circle with white printer."""

from PIL import Image, ImageDraw
import math


def draw_icon(size):
    """Draw a 1Password-style icon with a printer instead of the keyhole."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = size / 2, size / 2
    radius = size * 0.45

    # Blue circle background (#0572EC — 1Password brand blue)
    draw.ellipse(
        [cx - radius, cy - radius, cx + radius, cy + radius],
        fill=(5, 114, 236, 255),
    )

    # White printer icon centered in the circle
    # Scale all measurements relative to icon size
    s = size / 128  # scale factor (designed at 128px)

    # --- Printer body (main rectangle) ---
    body_w = size * 0.46
    body_h = size * 0.22
    body_x1 = cx - body_w / 2
    body_y1 = cy - body_h * 0.3
    body_x2 = cx + body_w / 2
    body_y2 = body_y1 + body_h
    body_r = 4 * s  # corner radius
    draw.rounded_rectangle(
        [body_x1, body_y1, body_x2, body_y2],
        radius=body_r,
        fill=(255, 255, 255, 255),
    )

    # --- Paper tray (top - paper going in) ---
    tray_w = size * 0.30
    tray_h = size * 0.18
    tray_x1 = cx - tray_w / 2
    tray_y1 = body_y1 - tray_h + 2 * s
    tray_x2 = cx + tray_w / 2
    tray_y2 = body_y1 + 2 * s
    draw.rectangle(
        [tray_x1, tray_y1, tray_x2, tray_y2],
        fill=(255, 255, 255, 255),
    )

    # --- Output paper (bottom) ---
    paper_w = size * 0.30
    paper_h = size * 0.20
    paper_x1 = cx - paper_w / 2
    paper_y1 = body_y2 - 2 * s
    paper_x2 = cx + paper_w / 2
    paper_y2 = paper_y1 + paper_h
    paper_r = 3 * s
    draw.rounded_rectangle(
        [paper_x1, paper_y1, paper_x2, paper_y2],
        radius=paper_r,
        fill=(255, 255, 255, 255),
    )

    # --- Paper lines (printed text on output paper) ---
    line_color = (5, 114, 236, 180)
    line_w = max(1, int(1.5 * s))
    line_margin_x = 6 * s
    line_gap = 5 * s

    for i in range(3):
        ly = paper_y1 + 6 * s + i * line_gap
        if ly + line_w > paper_y2 - 4 * s:
            break
        lx1 = paper_x1 + line_margin_x
        lx2 = paper_x2 - line_margin_x
        if i == 2:  # shorter last line
            lx2 = cx
        draw.line([(lx1, ly), (lx2, ly)], fill=line_color, width=line_w)

    # --- Small indicator dot on printer body ---
    dot_r = 2.5 * s
    dot_x = body_x2 - 8 * s
    dot_y = body_y1 + body_h / 2
    draw.ellipse(
        [dot_x - dot_r, dot_y - dot_r, dot_x + dot_r, dot_y + dot_r],
        fill=(5, 114, 236, 200),
    )

    return img


if __name__ == '__main__':
    for sz in (16, 48, 128):
        icon = draw_icon(sz)
        path = f'icon{sz}.png'
        icon.save(path)
        print(f'Saved {path} ({sz}x{sz})')
