import numpy as np


def normalize(vec):
    norm = np.linalg.norm(vec)
    if norm == 0:
        return vec
    return vec / norm


def combine_vectors(res, mob, text):
    return np.concatenate([0.2 * res, 0.6 * mob, 0.2 * text])
