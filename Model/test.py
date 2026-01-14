import ijson
import json

input_path = "websitescrap.json"
output_path = "websitescrap.jsonl"

with open(input_path, "r", encoding="utf-8") as f, open(output_path, "w", encoding="utf-8") as out:
    objects = ijson.items(f, "item")   # stream array items
    
    for obj in objects:
        out.write(json.dumps(obj) + "\n")

print("✅ Conversion completed! JSONL file created.")
