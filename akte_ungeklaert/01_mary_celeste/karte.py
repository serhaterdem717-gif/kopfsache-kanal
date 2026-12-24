# Küstenlinien (Natural Earth, gemeinfrei, via npm world-atlas) -> karte.json für szenen.js
import json, math, os
A = os.environ['AI']; d = json.load(open(A + '/f/wa/package/land-50m.json')); s, o = d['transform']['scale'], d['transform']['translate']
arcs = []
for a in d['arcs']:
    x = y = 0; l = []
    for p in a: x += p[0]; y += p[1]; l.append((x * s[0] + o[0], y * s[1] + o[1]))
    arcs.append(l)
W, H, L0, L1 = 2400, 4400, -84, 22; k = W / math.radians(L1 - L0); m = lambda b: math.log(math.tan(math.pi / 4 + math.radians(b) / 2)); Y0 = m(40) * k + H / 2
P = lambda lo, la: (round((math.radians(lo - L0)) * k, 1), round(Y0 - m(max(-80, min(84, la))) * k, 1))
land = []
for g in d['objects']['land']['geometries']:
    for poly in (g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]):
        r = []
        for i in poly[0]: q = arcs[i] if i >= 0 else arcs[~i][::-1]; r += q[1:] if r else q
        u = [r[0]]
        for lo, la in r[1:]:  # Datumsgrenze: keine Querstreifen
            while lo - u[-1][0] > 180: lo -= 360
            while lo - u[-1][0] < -180: lo += 360
            u.append((lo, la))
        for v in (-360, 0, 360):
            q = [P(lo + v, la) for lo, la in u]
            if any(-300 < x < W + 300 and -300 < y < H + 300 for x, y in q): land.append(q)
weg = [(-74, 40.5), (-60, 41), (-45, 40), (-30, 38), (-20, 37), (-10, 36.2), (-5.6, 35.95), (-1, 37), (4, 40), (8.9, 44.3)]; r = []
for a, b in zip(weg, weg[1:]): r += [P(a[0] + (b[0] - a[0]) * t / 12, a[1] + (b[1] - a[1]) * t / 12) for t in range(12)]
r.append(P(*weg[-1]))
json.dump({'land': land, 'route': r, 'mitte_y': H / 2, 'orte': [['NEW YORK', *P(-74, 40.7), 'mt'], ['AZOREN', *P(-25.5, 37.7), 'mt'], ['GENUA', *P(8.9, 44.4), 'mt']]}, open(A + '/karte.json', 'w')); print(len(land))
