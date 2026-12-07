#!/bin/sh
# Link the site's content folders to a content source, before each build.
#
#   CONTENT_DIR   the writing repo (or a copy shaped like it): finalized/ holds one
#                 folder per essay, library/ (optional) one note per book.
#                 default: content-sample/ (placeholder content kept in this repo)
#
# Creates two symlinks inside src/ (both git-ignored):
#   src/blog/posts     -> $CONTENT_DIR/finalized
#   src/library/books  -> $CONTENT_DIR/library
#
# Local preview with your real writing:
#   CONTENT_DIR=~/Developer/essays npm start
set -eu

root=$(cd "$(dirname "$0")/.." && pwd)
src=${CONTENT_DIR:-content-sample}
case $src in /*) ;; *) src=$root/$src ;; esac

if [ ! -d "$src/finalized" ]; then
  echo "mount-content: no finalized/ folder in $src" >&2
  exit 1
fi

link() { # link <target> <link path>
  if [ -L "$2" ]; then rm "$2"
  elif [ -e "$2" ]; then echo "mount-content: $2 exists and is not a link; leaving it" >&2; exit 1
  fi
  [ -d "$1" ] && ln -s "$1" "$2"
  return 0
}

link "$src/finalized" "$root/src/blog/posts"
link "$src/library" "$root/src/library/books"
echo "Content from: $src"
