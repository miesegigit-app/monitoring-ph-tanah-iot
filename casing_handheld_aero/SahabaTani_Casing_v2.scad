// SahabaTani Smart Soil Tester — Parametric Handheld Casing v2
// Exact-matched to SahabaTani_PCB.kicad_pcb (75 x 95 mm) & Front-Panel Reference

$fn = 48;

pcb_w = 75;
pcb_h = 95;
wall = 2.5;
case_w = pcb_w + 2 * wall + 2; // 82 mm
case_h = pcb_h + 2 * wall + 2; // 102 mm
case_d = 26;

module rounded_box(w, h, d, r=6) {
    hull() {
        for (x = [r, w-r], y = [r, h-r])
            translate([x, y, 0]) cylinder(r=r, h=d);
    }
}

module base_shell() {
    difference() {
        rounded_box(case_w, case_h, case_d, 8);
        // Inner cavity for 75x95mm PCB + 18650 Battery
        translate([wall, wall, wall])
            rounded_box(case_w - 2*wall, case_h - 2*wall, case_d, 6);
        // Bottom PG7 Cable Gland Hole (Sensor Tanah)
        translate([case_w/2, -1, case_d/2])
            rotate([-90, 0, 0]) cylinder(d=12.5, h=wall+3);
    }
    // 4x M3 PCB Mounting Bosses (matching H1-H4 at 4mm from PCB corners)
    for (bx = [wall+1+4, case_w-wall-1-4], by = [wall+1+4, case_h-wall-1-4]) {
        translate([bx, by, wall])
            difference() {
                cylinder(d=6.5, h=8);
                cylinder(d=2.8, h=9);
            }
    }
}

module top_lid() {
    translate([case_w + 12, 0, 0])
    difference() {
        rounded_box(case_w, case_h, 3.0, 8);
        // OLED 0.96" Window (Top Center)
        translate([case_w/2 - 14, case_h - 26, -1])
            cube([28, 16, 5]);
        // 3x LED Holes (ASAM, IDEAL, BASA)
        for (lx = [case_w/2 - 7, case_w/2, case_w/2 + 7])
            translate([lx, case_h - 33, -1]) cylinder(d=5.2, h=5);
        // 4x Tactile Button Cutouts (POWER, UKUR, KAL, PETAK)
        for (by = [case_h - 45, case_h - 57, case_h - 69, case_h - 81])
            translate([13, by - 3.5, -1]) cube([7.5, 7.5, 5]);
        // Buzzer Speaker Grille (Right of POWER)
        translate([case_w - 20, case_h - 42, -1]) {
            cylinder(d=1.6, h=5);
            for (a = [0:60:300])
                translate([3.2*cos(a), 3.2*sin(a), 0]) cylinder(d=1.6, h=5);
        }
    }
}

base_shell();
top_lid();
