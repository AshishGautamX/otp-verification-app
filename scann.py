import os
from datetime import datetime

def save_directory_structure(base_path, output_filename="directory_structure.txt"):
    output_path = os.path.join(base_path, output_filename)

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(f"Directory Structure for: {base_path}\n")
        f.write(f"Generated on: {datetime.now()}\n\n")

        for root, dirs, files in os.walk(base_path):
            level = root.replace(base_path, "").count(os.sep)
            indent = "│   " * level
            f.write(f"{indent}├── {os.path.basename(root)}/\n")

            sub_indent = "│   " * (level + 1)
            for file in files:
                f.write(f"{sub_indent}├── {file}\n")

    print(f"File structure saved at:\n{output_path}")


# 🔹 CHANGE THIS to your target directory
if __name__ == "__main__":
    target_directory = r"."   # Current directory
    save_directory_structure(target_directory)
