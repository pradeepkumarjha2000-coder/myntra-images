set -e
run () {
SRC="$1"; HOOK="$2"; OUT="$3"
ffmpeg -v error -stats -i "$SRC" \
 -loop 1 -framerate 30 -t 5  -i "$HOOK" \
 -loop 1 -framerate 30 -t 20 -i cap_c2.png \
 -loop 1 -framerate 30 -t 20 -i cap_c3.png \
 -loop 1 -framerate 30 -t 20 -i cap_c4.png \
 -loop 1 -framerate 30 -t 20 -i cap_c5.png \
 -filter_complex "\
[1:v]format=rgba,fade=t=out:st=2.97:d=0.10:alpha=1[h];\
[0:v][h]overlay=0:0:enable='between(t,0,3.07)'[v1];\
[2:v]format=rgba,fade=t=in:st=2.88:d=0.09:alpha=1[a2];\
[v1][a2]overlay=0:0:enable='between(t,2.88,6.00)'[v2];\
[v2][3:v]overlay=0:0:enable='between(t,6.00,8.80)'[v3];\
[v3][4:v]overlay=0:0:enable='between(t,8.80,11.80)'[v4];\
[v4][5:v]overlay=0:0:enable='between(t,11.80,14.78)'[v5]" \
 -map "[v5]" -map 0:a -c:v libx264 -crf 20 -preset fast -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT" -y
echo "done $OUT"
}
run "Jelly Bra Reel A - hook Dard.mp4" cap_hookA.png "Jelly Bra Reel EN-A - Underwire.mp4"
run "Jelly Bra Reel B - hook Chubhne.mp4" cap_hookB.png "Jelly Bra Reel EN-B - Adjusting.mp4"
