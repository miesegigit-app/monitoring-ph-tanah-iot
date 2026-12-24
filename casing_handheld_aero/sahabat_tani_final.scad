include <BOSL2/std.scad>
include <BOSL2/rounding.scad>

/* [View & Export Options] */
// Exploded Z offset for Lid (+22 mm default; set 0 for closed view)
lid_explode_z = 0;                 // [0:1:50]
// Show internal & panel electronic components (ESP32, MicroSD, Battery, OLED, Buttons, LEDs, Buzzer, PG7)
show_electronic_components = true;
// Part selection for inspection or 3D printing
part_to_render = "all";            // [all, base_only, lid_only]

/* [Outer Dimensions & Ergonomics] */
// Total outer length (Y axis)
case_length = 115;                 // [95:1:160]
// Total outer width (X axis)
case_width = 66;                   // [54:1:90]
// Ergonomic side waist indentation per side
grip_waist_depth = 2.5;            // [0:0.2:4]
// Height of the Base enclosure
base_height = 23;                  // [16:1:40]
// Height of the Lid enclosure
lid_height = 11;                   // [8:1:20]
// Shell wall thickness
wall_thickness = 2.5;              // [1.5:0.25:4]
// Outer corner radius
corner_radius = 10;                // [5:1:16]
// Top and bottom edge fillet radius
edge_fillet = 5;                   // [2:0.5:7]
// Interlocking lip & groove clearance
interlock_clearance = 0.3;         // [0.1:0.05:0.6]
// Interlocking step height
interlock_lip_height = 2.5;        // [1.5:0.5:4.5]

/* [Colors] */
// Center chassis & faceplate color
center_body_color = "#3D464F";
// Side ergonomic bumper color
side_bumper_color = "#43824C";
// Screen bezel & port trim color
bezel_trim_color = "#23292F";
// Faceplate label color
label_text_color = "#CFD8E2";

/* [Base Internal Mounts] */
// ESP32 DevKitC V4 length
esp32_length = 55.5;               // [45:0.5:65]
// ESP32 DevKitC V4 width
esp32_width = 28.5;                // [22:0.5:36]
// ESP32 standoff height
esp32_standoff_height = 3;       // [2:0.5:8]
// USB port cutout width
usb_port_width = 11;             // [8:0.5:16]
// USB port cutout height
usb_port_height = 6;             // [4:0.5:10]
// MicroSD SPI module length
sd_module_length = 42.5;           // [32:0.5:50]
// MicroSD SPI module width
sd_module_width = 24.5;            // [18:0.5:32]
// MicroSD M2 hole spacing X
sd_hole_spacing_x = 38;          // [28:0.5:46]
// MicroSD M2 hole spacing Y
sd_hole_spacing_y = 20;          // [14:0.5:28]
// MicroSD external slot width
sd_slot_width = 16;              // [12:0.5:22]
// MicroSD external slot height
sd_slot_height = 3;              // [2:0.5:6]
// Compartment divider thickness
divider_thickness = 1.5;           // [1:0.25:3]
// Li-ion battery length (Y)
battery_length = 38;             // [30:1:46]
// Li-ion battery thickness (X)
battery_thickness = 9.5;           // [7:0.5:12]
// PG7 cable gland hole diameter
pg7_gland_diameter = 12;         // [8:0.5:16]

/* [Lid Precision Cutouts] */
// OLED 0.96" window width
oled_window_width = 25;          // [18:0.5:34]
// OLED 0.96" window height
oled_window_height = 13;         // [10:0.5:20]
// OLED internal PCB width
oled_pcb_width = 29.5;             // [24:0.5:36]
// OLED internal PCB height
oled_pcb_height = 27.5;            // [22:0.5:34]
// Push button rounded square cutout size
button_cutout_size = 12.6;         // [10:0.2:15]
// Center-to-center vertical pitch between buttons
button_pitch = 16;               // [14:0.5:20]
// 5mm LED indicator hole diameter
led_hole_diameter = 5.2;           // [3:0.1:7]
// Buzzer internal retaining ring inner diameter
buzzer_ring_inner_dia = 12.4;      // [10:0.2:16]
// Buzzer grill small hole diameter
buzzer_grill_hole_dia = 1.5;       // [1:0.1:2.5]
$fn = 36;

// Waist profile helper centered around y = -8 mm
function waist_dx(y, w=grip_waist_depth) =
    (y > -38 && y < 22) ? w * 0.5 * (1 + cos(180 * (y + 8) / 30)) : 0;

// Derived layout coordinates
half_l = case_length / 2;
half_w = case_width / 2;
pillar_x = half_w - corner_radius;
pillar_y = half_l - corner_radius;
pillar_outer_r = 3.7;

esp32_cy = 22.0;
sd_cy = -16.0;
left_inner_at_sd = -(half_w - waist_dx(sd_cy) - wall_thickness);
sd_cx = left_inner_at_sd + sd_module_length/2 + 0.5;
div_x = sd_cx + sd_module_length/2 + 0.5 + divider_thickness/2;
right_inner_at_bat = half_w - waist_dx(-18.5) - wall_thickness;
bat_cx = (div_x + divider_thickness/2 + right_inner_at_bat) / 2;
bat_cy = -18.5;

oled_y = 30.0;
btn_x = -10.2;
btn_y_top = 6.0;
led_y = 10.5;
led_x_start = 6.8;
led_pitch = 6.2;
buzzer_x = 13.5;
buzzer_y = 1.5;

// Smooth aerodynamic 2D contour
function aero_profile_pts(L=case_length, W=case_width, R=corner_radius, waist=grip_waist_depth) =
    let(
        hl = L / 2,
        hw = W / 2,
        cx = hw - R,
        cy = hl - R,
        tr_arc = [for (a = [90:-15:0]) [cx + R * cos(a), cy + R * sin(a)]],
        right_side = [for (y = [cy - 3:-3:-cy + 3]) [hw - waist_dx(y, waist), y]],
        br_arc = [for (a = [0:-15:-90]) [cx + R * cos(a), -cy + R * sin(a)]],
        bl_arc = [for (a = [-90:-15:-180]) [-cx + R * cos(a), -cy + R * sin(a)]],
        left_side = [for (y = [-cy + 3:3:cy - 3]) [-hw + waist_dx(y, waist), y]],
        tl_arc = [for (a = [180:-15:90]) [-cx + R * cos(a), cy + R * sin(a)]]
    )
    concat(tr_arc, right_side, br_arc, bl_arc, left_side, tl_arc);

outer_path = aero_profile_pts();
core_path = offset(outer_path, delta=-0.35, closed=true);
inner_path = offset(outer_path, delta=-wall_thickness, closed=true);
mid_path_base = offset(outer_path, delta=-wall_thickness/2, closed=true);
mid_path_lid_outer = offset(outer_path, delta=-(wall_thickness/2 + interlock_clearance), closed=true);
mid_path_lid_inner = offset(outer_path, delta=-(wall_thickness + 0.9), closed=true);

// Clean non-self-intersecting 2D mask for left & right sculpted green side bumpers
module side_bumper_2d_mask() {
    bumper_split = 21.0;
    pts_right = concat(
        [for (y = [-half_l - 2:4:half_l + 2]) [bumper_split - 0.85 * waist_dx(y), y]],
        [[half_w + 4, half_l + 2], [half_w + 4, -half_l - 2]]
    );
    polygon(pts_right);
    mirror([1, 0, 0]) polygon(pts_right);
}

// Center nose/tail mask so charcoal chassis runs cleanly front-to-back
module center_channel_2d_mask() {
    bumper_split = 21.0;
    pts_center = concat(
        [for (y = [-half_l - 2:4:half_l + 2]) [bumper_split - 0.85 * waist_dx(y) + 0.5, y]],
        [for (y = [half_l + 2:-4:-half_l - 2]) [-(bumper_split - 0.85 * waist_dx(y) + 0.5), y]]
    );
    polygon(pts_center);
}

// Ergonomic vertical grip ribs on lower-middle waist
module grip_ribs() {
    rib_count = 5;
    rib_pitch = 4.4;
    for (side = [-1, 1]) {
        for (i = [-(rib_count-1)/2 : (rib_count-1)/2]) {
            y_pos = -26 + i * rib_pitch;
            x_surf = half_w - waist_dx(y_pos);
            translate([side * (x_surf + 0.1), y_pos, base_height / 2 - 0.5])
            hull() {
                translate([0, 0, -4.5]) sphere(r=0.8, $fn=16);
                translate([0, 0, 4.5]) sphere(r=0.8, $fn=16);
            }
        }
    }
}

// Port cutouts on Base (USB, MicroSD, PG7, M3 bottom counterbores)
module base_cutouts() {
    usb_z = wall_thickness + esp32_standoff_height + 3.8;
    sd_z = wall_thickness + esp32_standoff_height + 2.8;
    x_usb_wall = -(half_w - waist_dx(esp32_cy));
    x_sd_wall = -(half_w - waist_dx(sd_cy));

    // Bottom M3 screw counterbores
    for (sx = [-1, 1], sy = [-1, 1]) {
        translate([sx * pillar_x, sy * pillar_y, -0.1])
        cylinder(h=1.6, r=3.1);
        translate([sx * pillar_x, sy * pillar_y, -0.1])
        cylinder(h=base_height + 1, r=1.65);
    }

    // USB-C / Micro-USB port opening (11 x 6 mm) on upper-left side wall
    translate([x_usb_wall + 1.0, esp32_cy, usb_z])
    rotate([0, 90, 0])
    cuboid([usb_port_height, usb_port_width, 12], rounding=1.5, edges="Z");

    // USB outer recessed bezel pocket
    translate([x_usb_wall - 0.2, esp32_cy, usb_z])
    rotate([0, 90, 0])
    cuboid([usb_port_height + 3.6, usb_port_width + 4.4, 2.2], rounding=2.2, edges="Z");

    // MicroSD external slot (16 x 3 mm) on middle-left side wall
    translate([x_sd_wall + 1.0, sd_cy, sd_z])
    rotate([0, 90, 0])
    cuboid([sd_slot_height, sd_slot_width, 12], rounding=0.8, edges="Z");

    // MicroSD outer recessed bezel pocket
    translate([x_sd_wall - 0.2, sd_cy, sd_z])
    rotate([0, 90, 0])
    cuboid([sd_slot_height + 4.4, sd_slot_width + 3.6, 2.2], rounding=2.0, edges="Z");

    // PG7 cable gland hole (dia 12 mm) on bottom wall (-Y)
    translate([0, -half_l + 1, base_height / 2 + 0.5])
    rotate([90, 0, 0])
    cylinder(h=14, r=pg7_gland_diameter / 2, center=true);

    // Ergonomic grip ribs
    grip_ribs();
}

// 4 corner M3 mounting pillars for Base
module base_corner_pillars() {
    for (sx = [-1, 1], sy = [-1, 1]) {
        translate([sx * pillar_x, sy * pillar_y, wall_thickness])
        difference() {
            union() {
                cylinder(h=base_height - wall_thickness - 0.1, r=pillar_outer_r);
                cylinder(h=2.0, r=pillar_outer_r + 0.8);
                translate([sx * 2.2, sy * 2.2, (base_height - wall_thickness - 0.1)/2])
                rotate([0, 0, atan2(sy, sx)])
                cube([4.8, 3.0, base_height - wall_thickness - 0.1], center=true);
            }
            translate([0, 0, -wall_thickness - 0.1])
            cylinder(h=base_height + 1, r=1.65);
        }
    }
}

// ESP32 DevKitC V4 mount (55.5 x 28.5 mm, 3 mm standoffs)
module esp32_mount() {
    esp_z = wall_thickness;
    dx = esp32_length / 2 - 2.5;
    dy = esp32_width / 2 - 2.5;
    for (sx = [-1, 1], sy = [-1, 1]) {
        translate([sx * dx, esp32_cy + sy * dy, esp_z])
        difference() {
            cylinder(h=esp32_standoff_height, r=2.5);
            cylinder(h=esp32_standoff_height + 0.1, r=1.05);
        }
    }
    for (sy = [-1, 1]) {
        translate([0, esp32_cy + sy * (esp32_width/2 + 0.7), esp_z + esp32_standoff_height/2])
        cube([esp32_length - 12, 1.3, esp32_standoff_height + 1.2], center=true);
    }
}

// MicroSD Card SPI mount (42.5 x 24.5 mm, M2 holes 38 x 20 mm)
module microsd_mount() {
    sd_z = wall_thickness;
    for (sx = [-1, 1], sy = [-1, 1]) {
        translate([sd_cx + sx * sd_hole_spacing_x/2, sd_cy + sy * sd_hole_spacing_y/2, sd_z])
        difference() {
            cylinder(h=esp32_standoff_height, r=2.1);
            cylinder(h=esp32_standoff_height + 0.1, r=0.95);
        }
    }
}

// Dedicated Li-ion Battery Holder (Dudukan Baterai) + 1.5 mm Divider + Resistor Clip
module battery_holder_and_dividers() {
    div_h = base_height - wall_thickness - 4.0;

    // 1. Thin 1.5 mm divider wall separating MicroSD and Battery compartment
    difference() {
        translate([div_x, bat_cy + 1.5, wall_thickness + div_h/2])
        cube([divider_thickness, battery_length + 4, div_h], center=true);
        translate([div_x, bat_cy + battery_length/2 - 3, wall_thickness + div_h - 2.0])
        cube([divider_thickness + 1, 6.0, 5.0], center=true);
    }

    // 2. Sculpted Dudukan Baterai (3 U-cradle saddles + 2 end-stop retaining clips)
    for (dy = [-12, 0, 12]) {
        translate([bat_cx, bat_cy + dy, wall_thickness]) {
            difference() {
                translate([0, 0, 1.8])
                cube([battery_thickness + 2.2, 3.2, 3.6], center=true);
                translate([0, 0, 2.5])
                cube([battery_thickness + 0.2, 4.0, 3.0], center=true);
            }
            for (sx = [-1, 1]) {
                translate([sx * (battery_thickness/2 + 0.7), 0, 5.5])
                cube([1.3, 3.2, 11.0], center=true);
            }
        }
    }
    // Front & back battery end-stops
    for (sy = [-1, 1]) {
        translate([bat_cx, bat_cy + sy * (battery_length/2 + 0.9), wall_thickness + 5.0])
        difference() {
            cube([battery_thickness + 1.8, 1.6, 10.0], center=true);
            if (sy == 1)
                translate([0, 0, 3.0])
                cube([4.2, 2.4, 4.5], center=true);
        }
    }

    // 3. Mid-channel 3-Resistor & Wire Organizer Clip (between ESP32 and MicroSD)
    for (i = [-1:1]) {
        translate([-8 + i * 7.5, 1.5, wall_thickness + 2.2])
        difference() {
            cube([4.5, 6.5, 4.4], center=true);
            translate([0, 0, 0.8])
            cube([2.3, 7.0, 3.2], center=true);
        }
    }
}

// Flush dark inset port bezel collars clipped cleanly to outer Base contour
module base_port_bezels() {
    usb_z = wall_thickness + esp32_standoff_height + 3.8;
    sd_z = wall_thickness + esp32_standoff_height + 2.8;
    x_usb_wall = -(half_w - waist_dx(esp32_cy));
    x_sd_wall = -(half_w - waist_dx(sd_cy));

    color(bezel_trim_color)
    intersection() {
        linear_extrude(height=base_height)
        polygon(outer_path);

        union() {
            translate([x_usb_wall + 0.5, esp32_cy, usb_z])
            rotate([0, 90, 0])
            difference() {
                cuboid([usb_port_height + 3.4, usb_port_width + 4.2, 1.6], rounding=2.0, edges="Z");
                cuboid([usb_port_height + 0.1, usb_port_width + 0.1, 2.2], rounding=1.5, edges="Z");
            }
            translate([x_sd_wall + 0.5, sd_cy, sd_z])
            rotate([0, 90, 0])
            difference() {
                cuboid([sd_slot_height + 4.2, sd_slot_width + 3.4, 1.6], rounding=1.8, edges="Z");
                cuboid([sd_slot_height + 0.1, sd_slot_width + 0.1, 2.2], rounding=0.8, edges="Z");
            }
        }
    }
}

// Complete Base Solid (0 to 23 mm)
module base_part() {
    union() {
        // A. Charcoal center chassis & internal architecture
        color(center_body_color)
        union() {
            difference() {
                union() {
                    offset_sweep(core_path, height=base_height, bottom=os_circle(r=edge_fillet - 0.5), steps=7);
                    intersection() {
                        offset_sweep(outer_path, height=base_height, bottom=os_circle(r=edge_fillet), steps=7);
                        linear_extrude(height=base_height + 1)
                        center_channel_2d_mask();
                    }
                }
                translate([0, 0, wall_thickness])
                offset_sweep(inner_path, height=base_height, bottom=os_circle(r=max(1, edge_fillet - wall_thickness)), steps=7);

                translate([0, 0, base_height - interlock_lip_height])
                linear_extrude(height=interlock_lip_height + 0.2)
                polygon(mid_path_base);

                base_cutouts();
            }

            base_corner_pillars();
            esp32_mount();
            microsd_mount();
            battery_holder_and_dividers();
        }

        // B. Forest Green sculpted ergonomic side bumpers
        color(side_bumper_color)
        difference() {
            intersection() {
                offset_sweep(outer_path, height=base_height, bottom=os_circle(r=edge_fillet), steps=7);
                linear_extrude(height=base_height + 1)
                side_bumper_2d_mask();
            }
            translate([0, 0, wall_thickness])
            offset_sweep(inner_path, height=base_height, bottom=os_circle(r=max(1, edge_fillet - wall_thickness)), steps=7);

            translate([0, 0, base_height - interlock_lip_height])
            linear_extrude(height=interlock_lip_height + 0.2)
            polygon(mid_path_base);

            base_cutouts();
        }

        // C. Flush port trim bezels
        base_port_bezels();
    }
}

// Precision Lid cutouts using clean 2D-extruded rounded profiles
module lid_cutouts() {
    // Hollow interior of Lid (2.5 mm top wall)
    translate([0, 0, -0.5])
    offset_sweep(inner_path, height=lid_height - wall_thickness + 0.5, top=os_circle(r=max(1, edge_fillet - wall_thickness)), steps=7);

    // Wide recessed rounded OLED screen bezel pocket (0.85 mm deep)
    translate([0, oled_y, lid_height - 0.85])
    linear_extrude(height=1.5)
    rect([38.5, 20.5], rounding=3.0);

    // 1. OLED 0.96" I2C window (25 x 13 mm)
    translate([0, oled_y, lid_height - wall_thickness - 1])
    linear_extrude(height=wall_thickness + 2.5)
    rect([oled_window_width, oled_window_height], rounding=1.0);

    // 2. 4 Push Button rounded square cutouts (12.6 x 12.6 mm, 16 mm vertical pitch)
    for (i = [0:3]) {
        translate([btn_x, btn_y_top - i * button_pitch, lid_height - wall_thickness - 1])
        linear_extrude(height=wall_thickness + 2.5)
        rect([button_cutout_size, button_cutout_size], rounding=2.4);
    }

    // 3. 3 LED indicator holes (dia 5.2 mm)
    for (i = [0:2]) {
        translate([led_x_start + i * led_pitch, led_y, lid_height - wall_thickness - 1])
        cylinder(h=wall_thickness + 2.5, r=led_hole_diameter / 2);
    }

    // 4. Buzzer grill: 7 holes (dia 1.5 mm) below LED row
    translate([buzzer_x, buzzer_y, lid_height - wall_thickness - 1]) {
        cylinder(h=wall_thickness + 2.5, r=buzzer_grill_hole_dia / 2);
        for (a = [0:60:300]) {
            translate([3.3 * cos(a), 3.3 * sin(a), 0])
            cylinder(h=wall_thickness + 2.5, r=buzzer_grill_hole_dia / 2);
        }
    }
}

// Crisp raised faceplate typography matching product photo
module lid_faceplate_labels() {
    label_z = lid_height - 0.05;
    color(label_text_color) {
        translate([0, 48.0, label_z])
        linear_extrude(height=0.25)
        text("SAHABAT TANI", size=3.4, font="Liberation Sans:style=Bold", halign="center", valign="center");

        translate([0, 43.8, label_z])
        linear_extrude(height=0.25)
        text("SOIL TESTER", size=2.6, font="Liberation Sans:style=Bold", halign="center", valign="center");

        translate([led_x_start + led_pitch, led_y + 4.3, label_z])
        linear_extrude(height=0.22)
        text("ASAM  IDEAL  BASA", size=1.45, font="Liberation Sans:style=Bold", halign="center", valign="center");

        btn_labels = ["POWER", "UKUR / MEASURE", "KAL / CALIBRATE", "PETAK / PLOT"];
        for (i = [0:3]) {
            translate([btn_x + button_cutout_size/2 + 2.2, btn_y_top - i * button_pitch, label_z])
            linear_extrude(height=0.22)
            text(btn_labels[i], size=2.0, font="Liberation Sans:style=Bold", halign="left", valign="center");
        }
    }
}

// Complete Lid Solid (23 to 34 mm when closed)
module lid_part() {
    union() {
        // A. Charcoal center faceplate + downward interlocking lip + internal mounts
        color(center_body_color)
        union() {
            difference() {
                union() {
                    offset_sweep(core_path, height=lid_height, top=os_circle(r=edge_fillet - 0.5), steps=7);
                    intersection() {
                        offset_sweep(outer_path, height=lid_height, top=os_circle(r=edge_fillet), steps=7);
                        linear_extrude(height=lid_height + 1)
                        center_channel_2d_mask();
                    }
                    // Downward interlocking lip (0.3 mm clearance)
                    translate([0, 0, -(interlock_lip_height - interlock_clearance)])
                    linear_extrude(height=interlock_lip_height - interlock_clearance + 0.5)
                    difference() {
                        polygon(mid_path_lid_outer);
                        polygon(mid_path_lid_inner);
                    }
                }
                lid_cutouts();
            }

            // Internal OLED PCB cradle (29.5 x 27.5 mm)
            translate([0, oled_y, lid_height - wall_thickness - 3.2/2])
            difference() {
                cube([oled_pcb_width + 3.0, oled_pcb_height + 3.0, 3.2], center=true);
                cube([oled_pcb_width, oled_pcb_height, 3.8], center=true);
            }

            // Internal Buzzer retaining ring (ID 12.4 mm)
            translate([buzzer_x, buzzer_y, lid_height - wall_thickness - 4.2])
            difference() {
                cylinder(h=4.2, r=buzzer_ring_inner_dia/2 + 1.4);
                translate([0, 0, -0.1])
                cylinder(h=4.5, r=buzzer_ring_inner_dia/2);
            }

            // 4 Corner M3 screw bosses on underside of Lid
            for (sx = [-1, 1], sy = [-1, 1]) {
                translate([sx * pillar_x, sy * pillar_y, 0.1])
                difference() {
                    cylinder(h=lid_height - wall_thickness - 0.1, r=pillar_outer_r);
                    translate([0, 0, -0.1])
                    cylinder(h=lid_height - wall_thickness - 1.2, r=1.35);
                }
            }
        }

        // B. Forest Green sculpted ergonomic side bumpers on Lid
        color(side_bumper_color)
        difference() {
            intersection() {
                offset_sweep(outer_path, height=lid_height, top=os_circle(r=edge_fillet), steps=7);
                linear_extrude(height=lid_height + 1)
                side_bumper_2d_mask();
            }
            lid_cutouts();
        }

        // C. Dark OLED recessed bezel frame (3D difference of two clean extrusions)
        color(bezel_trim_color)
        translate([0, oled_y, lid_height - 0.88])
        difference() {
            linear_extrude(height=0.35)
            rect([38.4, 20.4], rounding=3.0);
            translate([0, 0, -0.1])
            linear_extrude(height=0.6)
            rect([oled_window_width + 0.1, oled_window_height + 0.1], rounding=1.0);
        }

        // D. Faceplate text labels
        lid_faceplate_labels();
    }
}

// Wokwi internal & panel electronic components (excluding external soil sensors)
module base_electronic_components() {
    esp_pcb_z = wall_thickness + esp32_standoff_height;

    // 1. ESP32 DevKitC V4
    translate([0, esp32_cy, esp_pcb_z]) {
        color("#1F2428") cube([esp32_length - 1, esp32_width - 1, 1.6], center=true);
        color("#B8C0C8") translate([10, 0, 2.2]) cube([18, 16, 2.8], center=true);
        color("#C8D0D8") translate([-esp32_length/2 + 2.5, 0, 2.0]) cube([7.5, 7.5, 2.8], center=true);
        color("#D4AF37") for (sy = [-1, 1])
            translate([0, sy * (esp32_width/2 - 2.2), 1.6]) cube([46, 2.2, 2.0], center=true);
    }

    // 2. MicroSD Card SPI Module (crimson PCB)
    translate([sd_cx, sd_cy, esp_pcb_z]) {
        color("#9E2222") cube([sd_module_length - 0.8, sd_module_width - 0.8, 1.6], center=true);
        color("#C4CCD4") translate([-sd_module_length/2 + 8.5, 0, 2.0]) cube([15, 14.5, 2.4], center=true);
        color("#22262A") translate([-sd_module_length/2 - 0.2, 0, 2.0]) cube([4.5, 11, 1.2], center=true);
    }

    // 3. Li-ion Rechargeable Battery in Dudukan Baterai
    translate([bat_cx, bat_cy, wall_thickness + 9.2]) {
        color("#2B6CB0") cuboid([battery_thickness - 0.4, battery_length - 0.6, 13.5], rounding=1.6);
        color("#D69E2E") translate([0, battery_length/2 - 3.5, 0])
        cuboid([battery_thickness - 0.2, 6.0, 13.7], rounding=1.4);
    }

    // 4. 3 LED Current-Limiting Resistors seated in organizer clips
    for (i = [-1:1]) {
        translate([-8 + i * 7.5, 1.5, wall_thickness + 2.6]) {
            color("#D8B888") rotate([90, 0, 0]) cylinder(h=5.5, r=1.0, center=true);
            color("#B83227") rotate([90, 0, 0]) cylinder(h=1.2, r=1.05, center=true);
        }
    }

    // 5. Black PG7 Cable Gland on bottom wall (-Y) leading to external soil probes
    color("#20252A")
    translate([0, -half_l, base_height / 2 + 0.5])
    rotate([90, 0, 0])
    union() {
        translate([0, 0, -4.5]) cylinder(h=8.0, r=pg7_gland_diameter/2 - 0.05, $fn=24);
        translate([0, 0, -5.0]) cylinder(h=2.8, r=8.2, $fn=6);
        translate([0, 0, -0.4]) cylinder(h=5.8, r=8.0, $fn=6);
        translate([0, 0, 5.2]) cylinder(h=5.5, r1=7.6, r2=6.0, $fn=24);
        translate([0, 0, 10.5]) cylinder(h=9.0, r=3.0, $fn=20);
    }
}

module lid_electronic_components() {
    // 1. OLED 0.96" I2C Module
    translate([0, oled_y, lid_height - wall_thickness - 1.6]) {
        color("#1A4E8A") cube([oled_pcb_width - 0.4, oled_pcb_height - 0.4, 1.5], center=true);
        color("#121820") translate([0, 0, 1.4])
        cuboid([oled_window_width - 0.4, oled_window_height - 0.4, 1.6], rounding=0.6);
        color("#7CE8FF") translate([-oled_window_width/2 + 1.8, 2.5, 2.25])
        linear_extrude(height=0.15)
        text("pH: 6.5 (IDEAL)", size=1.8, font="Liberation Mono:style=Bold");
        color("#7CE8FF") translate([-oled_window_width/2 + 1.8, -1.0, 2.25])
        linear_extrude(height=0.15)
        text("Suhu: 26.8C  65%", size=1.5, font="Liberation Mono:style=Bold");
        color("#7CE8FF") translate([-oled_window_width/2 + 1.8, -4.2, 2.25])
        linear_extrude(height=0.15)
        text("NPK: Cukup", size=1.5, font="Liberation Mono:style=Bold");
    }

    // 2. 4 Colored Push Buttons (White, Green, Blue, Yellow)
    btn_colors = ["#EAECEF", "#34A853", "#1E78D6", "#F2C938"];
    for (i = [0:3]) {
        translate([btn_x, btn_y_top - i * button_pitch, lid_height - wall_thickness]) {
            color(btn_colors[i])
            offset_sweep(
                rect([button_cutout_size - 0.6, button_cutout_size - 0.6], rounding=2.2),
                height=4.0,
                top=os_circle(r=1.0),
                steps=5
            );
            color("#22262A")
            translate([0, 0, -2.0])
            cube([12.0, 12.0, 4.0], center=true);
        }
    }

    // 3. 3 Indicator LEDs (5mm Red, Green, Blue)
    led_colors = ["#E53935", "#43A047", "#1E88E5"];
    for (i = [0:2]) {
        color(led_colors[i])
        translate([led_x_start + i * led_pitch, led_y, lid_height - wall_thickness]) {
            cylinder(h=2.2, r=2.4);
            translate([0, 0, 2.2]) sphere(r=2.4, $fn=20);
        }
    }

    // 4. Black Piezo Buzzer (dia 12 mm) inside retaining ring
    color("#1A1D20")
    translate([buzzer_x, buzzer_y, lid_height - wall_thickness - 4.0])
    cylinder(h=4.0, r=6.0);
}

// Internal snap-fit & retaining locks for components (no glue needed)
module base_snap_locks() {
    color(center_body_color) {
        // ESP32 left/right cantilever snap-fit clips
        for (sx = [-1, 1]) {
            translate([sx * (esp32_width / 2 + 0.8), 14, wall_thickness]) {
                cube([1.6, 8, esp32_standoff_height + 4.5], center=false);
                translate([sx < 0 ? 0.8 : -0.8, 0, esp32_standoff_height + 3.5])
                cube([1.4, 8, 1.2], center=false);
            }
        }
        // MicroSD module snap-fit clips
        for (sy = [-1, 1]) {
            translate([16, -18 + sy * (sd_module_width / 2 + 0.6), wall_thickness])
            cube([8, 1.6, 6.0], center=true);
        }
    }
}

module lid_retaining_locks() {
    color(center_body_color) {
        // 4x Button retaining collars on underside of Lid
        for (i = [0:3]) {
            translate([btn_x, btn_y_start - i * btn_pitch, lid_height - wall_thickness - 3.0])
            difference() {
                cube([15.2, 15.2, 3.0], center=true);
                cube([12.6, 12.6, 4.0], center=true);
            }
        }
        // 3x LED press-fit retaining sleeves
        for (i = [0:2]) {
            translate([led_x_start + i * led_pitch, led_y, lid_height - wall_thickness - 3.0])
            difference() {
                cylinder(h=3.0, r=3.8, $fn=24);
                translate([0, 0, -0.5]) cylinder(h=4.0, r=2.55, $fn=24);
            }
        }
    }
}

// Render selected assembly or individual printable solids
if (part_to_render == "base_only") {
    base_part();
    base_snap_locks();
} else if (part_to_render == "lid_only") {
    lid_part();
    lid_retaining_locks();
} else {
    base_part();
    base_snap_locks();
    if (show_electronic_components) {
        base_electronic_components();
    }

    translate([0, 0, base_height + lid_explode_z]) {
        lid_part();
        lid_retaining_locks();
        if (show_electronic_components) {
            lid_electronic_components();
        }
    }
}
