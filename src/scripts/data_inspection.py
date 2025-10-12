import pandas as pd
import numpy as np
import json
from pathlib import Path

# Configuration
INPUT_FILE = 'public/data/crs_data_final.csv'

df = pd.read_csv(INPUT_FILE)

print("COLS ",df.columns)

print("SHAPE ",df.shape)

print("HEAD ", df.head(2))
