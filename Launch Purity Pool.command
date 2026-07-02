#!/bin/zsh

cd "$(dirname "$0")" || exit 1

PORT=4173
URL="http://localhost:${PORT}"

echo "Starting the Purity Pool website..."
echo ""
echo "Your browser should open automatically at:"
echo "${URL}"
echo ""
echo "Keep this window open while viewing the website."
echo "Press Control-C when you are finished."
echo ""

open "$URL"
python3 -m http.server "$PORT"

