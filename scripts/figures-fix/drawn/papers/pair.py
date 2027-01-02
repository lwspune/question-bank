"""../books/pair.py for the drawings in this folder (same arguments)."""
import os, runpy
H = os.path.dirname(os.path.abspath(__file__))
os.environ["KIT_OUT"] = H
runpy.run_path(os.path.join(H, "..", "books", "pair.py"), run_name="__main__")
