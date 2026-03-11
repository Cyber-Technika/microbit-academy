import { useState, useEffect } from "react";

const EXPERIMENTS = [
  {
    id: 1, emoji: "👋", difficulty: "⭐",
    title: "Exp 1 — Say Hello!",
    kitUsed: ["Edge Connector Board", "Micro:bit LED display"],
    concept: "Your first program — showing text on the LED screen",
    type: "blocks",
    description: "Get your Micro:bit set up and make it display your first message. You'll learn how to use the MakeCode editor and flash code to your board.",
    steps: [
      "Plug your Micro:bit into your computer with the USB cable",
      "Slot the Micro:bit into the Edge Connector Board on your mounting plate",
      "Go to makecode.microbit.org in your browser",
      "Click '+ New Project' and give it a name",
      "Find the 'Basic' menu — drag out the 'show string' block",
      "Type your name inside the quotes",
      "Click the purple 'Download' button, then copy the file to your Micro:bit drive"
    ],
    code: `# This shows what the Blocks look like as Python code
# In MakeCode, click the {} Python button to see this!

basic.show_string("Hello World!")
basic.show_icon(IconNames.Heart)
basic.pause(1000)
basic.show_leds("""
    . # . # .
    # # # # #
    # # # # #
    . # # # .
    . . # . .
""")`,
    explain: [
      { part: "basic.show_string('Hello!')", meaning: "Scrolls your text across the 5×5 LED display" },
      { part: "basic.show_icon(IconNames.Heart)", meaning: "Shows a built-in picture — try Heart, Yes, No, Happy, Sad, Confused, Angry..." },
      { part: "basic.pause(1000)", meaning: "Waits 1000 milliseconds (= 1 second) before doing the next thing" },
      { part: "basic.show_leds(...)", meaning: "Draw your OWN picture! # = LED on, . = LED off — make a 5×5 grid" }
    ],
    challenge: "Make the Micro:bit show your name, then a heart, then your age. Can you draw a face using show_leds?",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-1-help"
  },
  {
    id: 2, emoji: "💡", difficulty: "⭐⭐",
    title: "Exp 2 — Light Sensor",
    kitUsed: ["Phototransistor", "2.2KΩ Resistor", "Breadboard", "Edge Connector Board", "Jumper Wires"],
    concept: "Analog inputs — the phototransistor measures light level",
    type: "blocks",
    description: "Wire up the phototransistor (a light sensor) to the breadboard. The Micro:bit reads how bright the room is and reacts. You'll learn about analog signals — values in a range, not just on/off!",
    steps: [
      "Place the phototransistor in the breadboard — long leg = positive, short leg = negative",
      "Connect a 2.2KΩ resistor between the long leg and the P0 pin on the edge connector",
      "Connect the short leg to GND on the edge connector",
      "Use jumper wires — check the wiring diagram in your booklet carefully!",
      "In MakeCode, use Pins → 'read analog pin P0' to get the light reading",
      "Test it by covering the phototransistor with your finger — the reading should drop!"
    ],
    code: `# Read the light sensor value from pin P0
# Value goes from 0 (dark) to 1023 (very bright)

def on_forever():
    light_level = pins.analog_read_pin(AnalogPin.P0)
    basic.show_number(light_level)
    basic.pause(500)

basic.forever(on_forever)`,
    explain: [
      { part: "pins.analog_read_pin(AnalogPin.P0)", meaning: "Reads a number from Pin 0. Analog = gives a range (0 to 1023), not just on/off" },
      { part: "0 to 1023", meaning: "Possible values — 0 means no light detected, 1023 means maximum brightness" },
      { part: "def on_forever():", meaning: "Defines a function that MakeCode runs over and over, forever" },
      { part: "Phototransistor", meaning: "A transistor that lets more electricity through when light hits it — the more light, the higher the number" }
    ],
    challenge: "Make the Micro:bit show a sun icon (Image.YES) when it's bright and a moon icon (Image.NO) when it's dark. Use an if/else statement comparing light_level to around 500!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/microbit-ex-2-using-light-sensor-and-analog-inputs/"
  },
  {
    id: 3, emoji: "🎚️", difficulty: "⭐⭐",
    title: "Exp 3 — LED Dimmer",
    kitUsed: ["Potentiometer", "Red or Green LED", "47Ω Resistor", "Breadboard", "Jumper Wires"],
    concept: "Potentiometer controls LED brightness with analog output",
    type: "blocks",
    description: "Wire up the potentiometer (the knob!) and an LED. Turning the knob changes how bright the LED glows. This is your first proper circuit combining input AND output!",
    steps: [
      "Place the LED in the breadboard — long leg (+) connects via 47Ω resistor to Pin P1",
      "LED short leg (−) connects to GND",
      "The potentiometer has 3 pins — middle pin goes to P0, one outer pin to 3V, the other to GND",
      "The 47Ω resistor MUST be included with the LED — it protects it from burning out",
      "Read P0 (knob value), then write that same value to P1 (LED brightness)",
      "Turn the knob and watch the LED brightness change!"
    ],
    code: `# Read the potentiometer on P0 (0-1023)
# Use that value to set LED brightness on P1 (0-1023)

def on_forever():
    knob_value = pins.analog_read_pin(AnalogPin.P0)
    pins.analog_write_pin(AnalogPin.P1, knob_value)
    basic.show_number(knob_value)
    basic.pause(100)

basic.forever(on_forever)`,
    explain: [
      { part: "Potentiometer", meaning: "A variable resistor — turning the knob changes resistance, which changes the voltage at the middle pin" },
      { part: "pins.analog_write_pin(AnalogPin.P1, value)", meaning: "Outputs a voltage level on Pin 1. 0 = fully off, 1023 = full brightness" },
      { part: "47Ω Resistor", meaning: "Protects the LED from too much current. Always use a resistor in series with an LED!" },
      { part: "knob_value", meaning: "A variable (labelled box) storing the potentiometer reading. It changes as you turn the knob" }
    ],
    challenge: "Map the potentiometer to control the number shown on the display. Add an if statement — if knob is over 800, show a happy face, otherwise show a sad face!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-3-further-help"
  },
  {
    id: 4, emoji: "⚙️", difficulty: "⭐⭐⭐",
    title: "Exp 4 — Motor & Transistor",
    kitUsed: ["Motor", "Fan Blade", "Transistor", "10KΩ Resistor", "Terminal Connector", "Jumper Wires"],
    concept: "Transistor as a switch — controlling a motor with digital output",
    type: "blocks",
    description: "The Micro:bit's pins can't directly power a motor — they're not strong enough! A transistor acts as an electrically-controlled switch. The Micro:bit's tiny signal tells the transistor to let a bigger current through to spin the motor.",
    steps: [
      "Attach the fan blade to the motor shaft (press it on gently — it should click)",
      "The transistor has 3 legs: Base (middle), Collector (left), Emitter (right) — flat side facing you",
      "Base → 10KΩ resistor → Pin P0 on the edge connector",
      "Collector → one motor wire (use the terminal connector to attach)",
      "Emitter → GND. The other motor wire → 3V",
      "Press Button A to set P0 HIGH and watch the fan spin!"
    ],
    code: `# Button A turns motor ON via transistor on P0
# Button B turns motor OFF

def on_button_pressed_a():
    pins.digital_write_pin(DigitalPin.P0, 1)
    basic.show_icon(IconNames.Yes)

def on_button_pressed_b():
    pins.digital_write_pin(DigitalPin.P0, 0)
    basic.show_icon(IconNames.No)

input.on_button_pressed(Button.A, on_button_pressed_a)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
    explain: [
      { part: "Transistor", meaning: "A tiny electronic switch with 3 legs. A small signal at the BASE switches a bigger current from COLLECTOR to EMITTER" },
      { part: "pins.digital_write_pin(DigitalPin.P0, 1)", meaning: "Sets Pin 0 HIGH (3.3V = on). Writing 0 instead sets it LOW (0V = off)" },
      { part: "input.on_button_pressed(Button.A, ...)", meaning: "Runs the function ONLY when button A is pressed — called an event handler" },
      { part: "10KΩ Resistor", meaning: "Limits the current going into the transistor base — stops it from being damaged" }
    ],
    challenge: "Add a third mode: hold BOTH buttons at the same time (Button.AB) to flash the motor on/off rapidly 5 times. This is called pulsing!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/experiment-4-using-a-transistor-to-drive-a-motor/"
  },
  {
    id: 5, emoji: "🌀", difficulty: "⭐⭐⭐",
    title: "Exp 5 — Accelerometer Fan",
    kitUsed: ["Motor", "Fan Blade", "Transistor", "10KΩ Resistor", "Jumper Wires"],
    concept: "Built-in accelerometer controls motor speed — analog output",
    type: "blocks",
    description: "Keep your motor circuit from Experiment 4. Now tilt the Micro:bit to control how fast the fan spins — the further you tilt forward, the faster it goes. Like flying a drone!",
    steps: [
      "Keep the same motor circuit from Experiment 4",
      "The accelerometer is built into the Micro:bit — no extra wiring!",
      "It measures tilt: X axis = left/right, Y axis = forward/back",
      "Tilting forward gives a negative Y value, tilting back gives positive",
      "Map the tilt angle to a motor speed (0-1023)"
    ],
    code: `# Tilt forward to speed up the fan
# accelerometer Y axis: forward tilt = negative values

def on_forever():
    tilt = input.acceleration(Dimension.Y)
    
    if tilt < 0:
        # Forward tilt — make speed positive
        speed = -tilt
        if speed > 1023:
            speed = 1023
        pins.analog_write_pin(AnalogPin.P0, speed)
        basic.show_number(speed)
    else:
        # Tilted back or level — stop motor
        pins.analog_write_pin(AnalogPin.P0, 0)
        basic.show_icon(IconNames.Asleep)
    
    basic.pause(100)

basic.forever(on_forever)`,
    explain: [
      { part: "input.acceleration(Dimension.Y)", meaning: "Reads the Y-axis tilt. Tilting forward = negative numbers, backwards = positive" },
      { part: "speed = -tilt", meaning: "Makes the negative number positive (e.g. -400 becomes 400). We only want 0 or higher for speed" },
      { part: "analog_write (0 to 1023)", meaning: "Unlike digital (just on/off), analog gives a range — like adjusting a volume knob!" },
      { part: "Dimension.X / Y / Z", meaning: "X = left/right tilt, Y = forward/back, Z = up/down (gravity pulls down). All three can be read!" }
    ],
    challenge: "Add a maximum speed limit! If the user tilts too far and would get speed over 800, cap it at 800 and show a warning icon. Can you also add a gentle acceleration?",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-5-further-help"
  },
  {
    id: 6, emoji: "🎵", difficulty: "⭐⭐⭐",
    title: "Exp 6 — Piezo Buzzer",
    kitUsed: ["Piezo Element Buzzer", "Jumper Wires", "Edge Connector Board"],
    concept: "Playing tones and melodies — frequency and music",
    type: "blocks",
    description: "Connect the tiny buzzer and compose music! The Micro:bit plays specific musical notes by sending rapid pulses of electricity. The speed of pulses = the pitch of the note.",
    steps: [
      "Connect one buzzer wire to Pin P0 on the edge connector",
      "Connect the other buzzer wire to GND",
      "In MakeCode, find the 'Music' category in the blocks menu",
      "Use 'play tone' blocks to build a melody",
      "Each tone has a frequency (Hz) and a duration (beats)"
    ],
    code: `# Play a tune when button A is pressed
# Note frequencies: C=262, D=294, E=330, F=349, G=392, A=440

def on_button_pressed_a():
    music.play_tone(262, music.beat(BeatFraction.Quarter))
    music.play_tone(294, music.beat(BeatFraction.Quarter))
    music.play_tone(330, music.beat(BeatFraction.Quarter))
    music.play_tone(349, music.beat(BeatFraction.Quarter))
    music.play_tone(392, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Quarter))

input.on_button_pressed(Button.A, on_button_pressed_a)`,
    explain: [
      { part: "music.play_tone(262, duration)", meaning: "Plays a sound at 262 Hz (Middle C) for the given time. Higher number = higher pitch" },
      { part: "music.beat(BeatFraction.Quarter)", meaning: "A quarter note length. Try Half, Whole, or Eighth for different note durations" },
      { part: "music.rest(...)", meaning: "Silence for a beat — gaps between notes are just as important as the notes themselves!" },
      { part: "Piezo Buzzer", meaning: "A ceramic disc that vibrates when electricity pulses through it. Faster pulses = higher pitch" }
    ],
    challenge: "Program the first few notes of a song you know! Try 'Twinkle Twinkle' (C C G G A A G...) or look up 'Happy Birthday note frequencies' online.",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-6-help"
  },
  {
    id: 7, emoji: "💨", difficulty: "⭐⭐⭐",
    title: "Exp 7 — Wind Power",
    kitUsed: ["Motor", "Fan Blade", "Transistor", "10KΩ Resistor", "Breadboard", "Jumper Wires"],
    concept: "PYTHON: Variables, if/elif/else, analog input as generator",
    type: "python",
    description: "🐍 YOUR FIRST PYTHON EXPERIMENT! Blow on the fan — the spinning motor becomes a generator producing electricity! The Micro:bit reads the tiny voltage and shows your wind power level. You write real Python code in MakeCode's Python editor.",
    steps: [
      "Click the '{}' Python button at the TOP of MakeCode to switch to Python mode",
      "The motor circuit is the same as Exp 4 — but now the motor is WIRED as a generator on P0",
      "Blow on the fan blade to spin it",
      "The spinning motor generates a tiny voltage that the Micro:bit reads on P0",
      "Your Python code reads this and shows the wind power level!"
    ],
    code: `# PYTHON CODE — type this in the MakeCode Python editor
# Spin the fan by blowing on it to generate electricity!

def on_forever():
    # Read the voltage generated by the spinning motor
    wind_power = pins.analog_read_pin(AnalogPin.P0)
    
    # Show the number on screen
    basic.show_number(wind_power)
    
    # React to the wind power level
    if wind_power > 700:
        basic.show_icon(IconNames.Happy)    # Strong wind!
    elif wind_power > 300:
        basic.show_icon(IconNames.Meh)      # Medium wind
    else:
        basic.show_icon(IconNames.Sad)      # Not much wind
    
    basic.pause(200)

basic.forever(on_forever)`,
    explain: [
      { part: "# PYTHON CODE", meaning: "Lines starting with # are COMMENTS — notes just for you. Python ignores them completely" },
      { part: "wind_power = pins.analog_read_pin(AnalogPin.P0)", meaning: "Store the pin reading in a VARIABLE called wind_power. Like putting the number in a labelled box!" },
      { part: "if wind_power > 700:", meaning: "Check IF the value is more than 700. If yes, run the indented code underneath" },
      { part: "elif wind_power > 300:", meaning: "ELSE IF — only checked when the first 'if' was False. You can chain as many as you need" },
      { part: "else:", meaning: "Runs if NONE of the conditions above were True. The fallback option" },
      { part: "Indentation (4 spaces)", meaning: "SUPER IMPORTANT in Python! Spaces before a line tell Python it belongs inside the if/elif/else block above it" }
    ],
    challenge: "Add a SCORE variable that increases by 1 each time wind_power is over 700. Show the score every 5 seconds using a counter. You're building a wind power game!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/experiment-7-wind-power"
  },
  {
    id: 8, emoji: "🧭", difficulty: "⭐⭐⭐⭐",
    title: "Exp 8 — Compass Game",
    kitUsed: ["Built-in compass sensor", "No extra wiring needed!"],
    concept: "PYTHON: Functions with parameters, return values, compass sensor",
    type: "python",
    description: "🐍 Use the Micro:bit's built-in compass to make a compass that always points North! Then level it up into a direction-guessing game. You'll write your own functions that take inputs and give back results.",
    steps: [
      "No extra wiring for this one — uses the built-in compass!",
      "First time you run it, the Micro:bit will ask you to CALIBRATE — tilt it until all LEDs light up",
      "The compass gives a heading: 0=North, 90=East, 180=South, 270=West",
      "Write a function that converts a heading number into an arrow direction",
      "Call your function and display the arrow!"
    ],
    code: `# PYTHON CODE — Compass that always points North!
# Heading: 0=North, 90=East, 180=South, 270=West

def get_arrow(heading):
    # Returns the right arrow for a given heading
    if heading < 22 or heading >= 338:
        return ArrowNames.North
    elif heading < 67:
        return ArrowNames.NorthEast
    elif heading < 112:
        return ArrowNames.East
    elif heading < 157:
        return ArrowNames.SouthEast
    elif heading < 202:
        return ArrowNames.South
    elif heading < 247:
        return ArrowNames.SouthWest
    elif heading < 292:
        return ArrowNames.West
    else:
        return ArrowNames.NorthWest

def on_forever():
    heading = input.compass_heading()
    arrow = get_arrow(heading)
    basic.show_arrow(arrow)
    basic.pause(200)

basic.forever(on_forever)`,
    explain: [
      { part: "def get_arrow(heading):", meaning: "DEFINE a function called get_arrow. It receives a 'heading' number as input (a parameter)" },
      { part: "return ArrowNames.North", meaning: "The function RETURNS this value back to whoever called it. Like answering a question" },
      { part: "arrow = get_arrow(heading)", meaning: "CALL the function, give it the heading, and store what it returns in the variable 'arrow'" },
      { part: "heading < 22 or heading >= 338", meaning: "Two conditions joined with 'or' — if EITHER is True, the whole thing is True" },
      { part: "input.compass_heading()", meaning: "Returns 0–359 degrees. 0 = pointing North, increases clockwise like a real compass" }
    ],
    challenge: "Make a direction game! Pick a random target direction (use randint(0, 359)), tell the player to face that way, and award a point when they get within 20 degrees. Use abs() to check how close they are!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-8-further-help"
  },
  {
    id: 9, emoji: "⚡", difficulty: "⭐⭐⭐⭐",
    title: "Exp 9 — Capacitor Charge",
    kitUsed: ["470µF Electrolytic Capacitor", "10KΩ Resistor", "Breadboard", "Jumper Wires"],
    concept: "PYTHON: While loops, timing, capacitors as charge stores",
    type: "python",
    description: "🐍 A capacitor is like a tiny rechargeable battery. Wire one up and measure how long it takes to charge! You'll use a WHILE LOOP to count the charge time — and discover how resistance affects it.",
    steps: [
      "⚠️ IMPORTANT: The capacitor has polarity — stripe on the side marks the NEGATIVE leg (also the shorter leg)",
      "Negative leg → GND. Positive leg → through 10KΩ resistor → Pin P0",
      "Also connect a direct wire from the capacitor positive leg to Pin P1",
      "P0 will charge the capacitor; P1 will check if it's charged yet",
      "Press Button A to discharge then re-time the charge — the count shows how long it took!"
    ],
    code: `# PYTHON CODE — Time how long the capacitor takes to charge

def measure_charge_time():
    # Step 1: Discharge the capacitor fully
    pins.digital_write_pin(DigitalPin.P0, 0)
    basic.pause(2000)  # Wait 2 seconds to fully discharge
    
    # Step 2: Start charging and counting
    pins.digital_write_pin(DigitalPin.P0, 1)
    count = 0
    
    # Step 3: Keep counting until P1 reads HIGH (= fully charged)
    while pins.digital_read_pin(DigitalPin.P1) == 0:
        count = count + 1
    
    return count  # How many loops it took

def on_button_pressed_a():
    basic.show_string("GO")
    result = measure_charge_time()
    basic.show_number(result)

input.on_button_pressed(Button.A, on_button_pressed_a)`,
    explain: [
      { part: "while pins.digital_read_pin(DigitalPin.P1) == 0:", meaning: "WHILE LOOP: keeps repeating as long as P1 is LOW (not charged yet). Stops when P1 goes HIGH" },
      { part: "count = count + 1", meaning: "Each loop adds 1. After the loop, count tells you how many times it repeated = time taken" },
      { part: "== 0 (double equals)", meaning: "Double == means CHECK if equal. Single = means STORE a value. Easy to mix up — very common mistake!" },
      { part: "470µF Capacitor", meaning: "µF = microfarads. Larger value = stores more charge = takes longer to fill up" },
      { part: "10KΩ Resistor", meaning: "Slows down the charge rate. Bigger resistance = slower charge. This is the famous RC (resistor-capacitor) circuit!" }
    ],
    challenge: "Try replacing the 10KΩ resistor with the phototransistor from Exp 2. Does covering the sensor change the charge time? You've built a light-sensitive timer!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-9-help"
  },
  {
    id: 10, emoji: "🌈", difficulty: "⭐⭐⭐⭐",
    title: "Exp 10 — RGB LED",
    kitUsed: ["RGB 5mm LED", "3× 47Ω Resistors", "Breadboard", "Jumper Wires"],
    concept: "PYTHON: Lists, for loops, functions with multiple parameters",
    type: "python",
    description: "🐍 The RGB LED has THREE coloured LEDs in one package — Red, Green, Blue. Mix them in different amounts to make any colour! This is exactly how your phone screen and computer monitor make every colour you see.",
    steps: [
      "The RGB LED has 4 legs — the LONGEST leg is the common cathode (GND)",
      "The other 3 legs are Red, Green, Blue — check your booklet for which is which",
      "Each colour leg → its own 47Ω resistor → P0 (Red), P1 (Green), P2 (Blue)",
      "The longest common leg → GND",
      "Control each colour with analog_write 0 (off) to 1023 (full brightness)"
    ],
    code: `# PYTHON CODE — RGB LED colour mixing!
# Red + Green = Yellow. Red + Blue = Purple. All = White!

def set_colour(red, green, blue):
    pins.analog_write_pin(AnalogPin.P0, red)
    pins.analog_write_pin(AnalogPin.P1, green)
    pins.analog_write_pin(AnalogPin.P2, blue)

# A list of [red, green, blue] combinations
colours = [
    [1023, 0,    0   ],  # Red
    [0,    1023, 0   ],  # Green
    [0,    0,    1023],  # Blue
    [1023, 1023, 0   ],  # Yellow = Red + Green
    [0,    1023, 1023],  # Cyan   = Green + Blue
    [1023, 0,    1023],  # Purple = Red + Blue
    [1023, 1023, 1023],  # White  = All on!
]

def on_forever():
    for colour in colours:
        set_colour(colour[0], colour[1], colour[2])
        basic.pause(1000)

basic.forever(on_forever)`,
    explain: [
      { part: "def set_colour(red, green, blue):", meaning: "A function with THREE parameters. Calling it like set_colour(1023, 0, 0) gives red=1023, green=0, blue=0" },
      { part: "colours = [[1023,0,0], ...]", meaning: "A LIST of lists! Each item is itself a list of 3 numbers [R, G, B]" },
      { part: "for colour in colours:", meaning: "Loop through the list. Each time round, 'colour' becomes the next item — e.g. [1023, 0, 0]" },
      { part: "colour[0], colour[1], colour[2]", meaning: "Access items inside a list by position number. [0]=first, [1]=second, [2]=third" },
      { part: "RGB mixing", meaning: "Red + Green = Yellow. Red + Blue = Purple. Green + Blue = Cyan. All three = White. Same as mixing coloured light!" }
    ],
    challenge: "Connect the potentiometer from Exp 3 and use it to cycle through your colours list! Map the knob value (0-1023) to a position in the list using integer division. You've built a colour wheel!",
    kitronikUrl: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-10-help"
  }
];

const KIT_CONTENTS = [
  { item: "Edge Connector Board", count: "×1", icon: "🔌", desc: "Slots onto the bottom of your Micro:bit and breaks out all the gold pins so you can connect wires to them easily" },
  { item: "Breadboard", count: "×1", icon: "🟫", desc: "Push component legs into the holes to connect them — no soldering needed! Holes in the same row are connected underneath" },
  { item: "5mm LEDs", count: "×8", icon: "💡", desc: "2 red, 2 orange, 2 yellow, 2 green. Long leg = positive (+). Always use a 47Ω resistor to protect them!" },
  { item: "RGB LED", count: "×1", icon: "🌈", desc: "One LED with Red, Green and Blue LEDs inside. Mix colours by controlling each one independently" },
  { item: "Push Switches", count: "×4", icon: "🔘", desc: "Buttons for your circuits. When pressed they connect two pins together, completing a circuit" },
  { item: "Potentiometer (100K)", count: "×1", icon: "🎚️", desc: "A rotary knob — turning it changes resistance and gives an analog voltage from 0 to 3.3V. Like a volume knob!" },
  { item: "Motor + Fan Blade", count: "×1", icon: "⚙️", desc: "Small DC motor — spin it with electricity OR spin it with wind to generate electricity. Press the blade on gently" },
  { item: "Transistor", count: "×1", icon: "🔺", desc: "A tiny electronic switch with 3 legs. Small signal at the Base controls a bigger current through it. Flat side faces you: Base/Collector/Emitter left to right" },
  { item: "Piezo Buzzer", count: "×1", icon: "🔊", desc: "Makes sound when you send pulses of electricity through it. Faster pulses = higher pitched sound" },
  { item: "Phototransistor", count: "×1", icon: "👁️", desc: "Like the transistor but controlled by LIGHT — more light = more current flows. Used as a light sensor" },
  { item: "470µF Capacitor", count: "×1", icon: "⚡", desc: "Stores electrical charge like a tiny battery. The stripe down the side marks the NEGATIVE leg — must be connected correctly!" },
  { item: "Resistors", count: "×15", icon: "〰️", desc: "47Ω (orange-orange-black), 2.2KΩ (red-red-red), 10KΩ (brown-black-orange). Read the colour bands — check the Electronics tab for help!" },
  { item: "Jumper Wires", count: "×20", icon: "🔗", desc: "10× Male-Male (breadboard to breadboard), 10× Male-Female (breadboard to edge connector). Red for power, black for GND is good practice!" },
  { item: "Mounting Plate", count: "×1", icon: "🟦", desc: "Holds the breadboard, edge connector and Micro:bit all in one place so things don't slide around while you build" },
];

const ELECTRONICS_BASICS = [
  { title: "The Breadboard", icon: "🟫", content: "A breadboard has rows of holes connected underneath by metal strips. Push component legs into the SAME ROW to connect them. The long rails marked + and − on each side are usually wired to 3V and GND.", tip: "The gap down the middle separates the two halves! Columns A-E are connected together. Columns F-J are connected together. But the gap breaks the connection — components need to span the gap to connect across it." },
  { title: "Resistors", icon: "〰️", content: "Resistors slow down electrical current. They have colour bands that tell you the value in Ohms (Ω). They can go in either way round — they have no positive or negative side.", tip: "ALWAYS use a 47Ω resistor in series with an LED connected to 3.3V. Without one, too much current flows, the LED burns out almost instantly — and you can't un-burn an LED!" },
  { title: "LEDs (Light Emitting Diodes)", icon: "💡", content: "LEDs only work ONE way round. Long leg = positive (+), connect toward the power. Short leg = negative (−), connect toward GND. If it doesn't light up, try flipping it around.", tip: "Wiring order: Pin → Resistor → LED long leg (+) → LED short leg (−) → GND. The resistor can go either side of the LED, but must be in the same path." },
  { title: "The Transistor", icon: "🔺", content: "3 legs with the flat side facing you: BASE (middle), COLLECTOR (left), EMITTER (right). A tiny signal at Base switches the bigger current path from Collector through to Emitter.", tip: "Think of it as a tap — the Base is the handle, and it controls the flow through the Collector-Emitter path. The Micro:bit turns the 'tap' via the Base." },
  { title: "Jumper Wires", icon: "🔗", content: "Male-to-Male (pin on both ends): for breadboard connections. Male-to-Female (pin one end, socket other): for connecting breadboard components to the edge connector headers.", tip: "Colour code your wires: Red = 3V power, Black = GND, other colours = signals. It makes debugging much, much easier when wires are colour-coded." },
  { title: "GND and 3V Pins", icon: "🔋", content: "Every circuit needs a complete loop. The 3V pin is the positive supply from the Micro:bit. GND (Ground) is the negative/return path at 0 volts. Current flows FROM 3V, through your components, TO GND.", tip: "If your circuit doesn't work, check your GND connections FIRST. A disconnected ground wire is the most common beginner circuit problem!" },
];

const RESOURCES = [
  { name: "MakeCode Editor", url: "https://makecode.microbit.org", icon: "💻", desc: "Write Blocks OR Python, then flash to your Micro:bit. This is your main tool — bookmark it!" },
  { name: "Kitronik Experiment Guides", url: "https://kitronik.co.uk/blogs/resources/inventors-kit-experiment-1-help", icon: "📖", desc: "Official step-by-step guides for all 10 experiments with wiring diagrams" },
  { name: "MakeCode Python Reference", url: "https://makecode.microbit.org/python", icon: "🐍", desc: "Full list of every Python command available in MakeCode for Micro:bit" },
  { name: "Insight Mr Bit", url: "http://www.insightresources.co.uk/microbit/kitronik.html", icon: "🎓", desc: "Interactive resources made specifically for this Kitronik Inventors Kit" },
  { name: "Micro:bit Project Ideas", url: "https://microbit.org/projects/", icon: "🚀", desc: "Official project ideas from the Micro:bit foundation — loads of inspiration for 'what next?'" },
  { name: "Ask Claude AI", url: "https://claude.ai", icon: "🤖", desc: "Ask Claude anything about Python or electronics — explains things clearly and is always patient" },
  { name: "CS First (Google)", url: "https://csfirst.withgoogle.com", icon: "🌐", desc: "Free Python and coding courses from Google — great for learning beyond the Micro:bit" },
  { name: "Micro:bit Full Python Docs", url: "https://microbit-micropython.readthedocs.io", icon: "📚", desc: "Deep-dive Python reference for when you're ready to go beyond MakeCode" },
];

const Stars = () => {
  const stars = Array.from({ length: 80 }, (_, i) => ({ id: i, x: Math.random() * 100, y: Math.random() * 100, size: Math.random() * 2 + 0.5, opacity: Math.random() * 0.45 + 0.1, delay: Math.random() * 4 }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {stars.map(s => <div key={s.id} style={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, borderRadius: "50%", background: "white", opacity: s.opacity, animation: `twinkle ${2 + s.delay}s ${s.delay}s infinite alternate` }} />)}
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedExp, setSelectedExp] = useState(null);
  const [completedExps, setCompletedExps] = useState([]);
  const [pilotName, setPilotName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState("steps");

  useEffect(() => {
    const n = localStorage.getItem("inventor_name"); const c = localStorage.getItem("inventor_done");
    if (n) setPilotName(n); if (c) setCompletedExps(JSON.parse(c));
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `@keyframes twinkle{from{opacity:0.1}to{opacity:0.7}}@keyframes floatUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes pop{0%{transform:scale(0.85);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#030915}::-webkit-scrollbar-thumb{background:#00d4ff22;border-radius:3px}`;
    document.head.appendChild(style); return () => document.head.removeChild(style);
  }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };
  const saveName = () => { if (nameInput.trim()) { setPilotName(nameInput.trim()); localStorage.setItem("inventor_name", nameInput.trim()); showToast(`Welcome, Inventor ${nameInput.trim()}! 🔬`); } };
  const completeExp = (id) => { const u = [...new Set([...completedExps, id])]; setCompletedExps(u); localStorage.setItem("inventor_done", JSON.stringify(u)); showToast("🎉 Experiment complete! You're on fire!"); };

  const S = {
    app: { minHeight: "100vh", background: "linear-gradient(155deg,#020a1a 0%,#040f22 60%,#020a1a 100%)", fontFamily: "'Courier New',monospace", color: "#ddeeff", position: "relative" },
    nav: { background: "rgba(2,8,22,0.97)", borderBottom: "2px solid #00d4ff33", padding: "0 14px", display: "flex", alignItems: "center", gap: "3px", flexWrap: "wrap", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" },
    logo: { fontSize: "14px", fontWeight: "bold", color: "#00d4ff", padding: "13px 0", letterSpacing: "2px", marginRight: "8px", textShadow: "0 0 18px #00d4ff66", whiteSpace: "nowrap" },
    navBtn: (a) => ({ background: a ? "rgba(0,212,255,0.13)" : "transparent", border: a ? "1px solid #00d4ff55" : "1px solid transparent", color: a ? "#00d4ff" : "#556677", padding: "6px 10px", borderRadius: "6px", cursor: "pointer", fontSize: "11px", transition: "all 0.2s", fontFamily: "inherit", whiteSpace: "nowrap" }),
    main: { maxWidth: "920px", margin: "0 auto", padding: "24px 14px", position: "relative", zIndex: 1 },
    card: { background: "rgba(0,12,35,0.9)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: "12px", padding: "20px", marginBottom: "16px", backdropFilter: "blur(8px)", animation: "fadeIn 0.3s ease" },
    h1: { fontSize: "24px", color: "#00d4ff", textShadow: "0 0 28px rgba(0,212,255,0.35)", marginBottom: "10px", letterSpacing: "1px" },
    h2: { fontSize: "15px", color: "#00d4ff", marginBottom: "12px", borderBottom: "1px solid rgba(0,212,255,0.15)", paddingBottom: "9px" },
    code: { background: "#010a16", border: "1px solid rgba(0,212,255,0.12)", borderRadius: "8px", padding: "14px", fontFamily: "'Courier New',monospace", fontSize: "11.5px", lineHeight: "1.85", color: "#7fff7f", overflowX: "auto", whiteSpace: "pre", marginBottom: "12px" },
    btn: (c) => ({ background: c === "green" ? "linear-gradient(135deg,#005522,#003311)" : c === "yellow" ? "linear-gradient(135deg,#554400,#332200)" : "linear-gradient(135deg,#111a2a,#0a1018)", border: c === "green" ? "1px solid #00882233" : c === "yellow" ? "1px solid #aa880033" : "1px solid #22334455", color: c === "yellow" ? "#ddaa33" : "#aabbcc", padding: "8px 16px", borderRadius: "7px", cursor: "pointer", fontSize: "12px", fontFamily: "inherit", marginRight: "7px", marginTop: "7px", transition: "all 0.2s" }),
    tag: (c) => ({ display: "inline-flex", alignItems: "center", background: c === "python" ? "rgba(40,180,40,0.12)" : "rgba(0,130,255,0.12)", border: `1px solid ${c === "python" ? "rgba(40,180,40,0.35)" : "rgba(0,130,255,0.35)"}`, color: c === "python" ? "#77ee77" : "#77aaff", borderRadius: "20px", padding: "2px 10px", fontSize: "10px", marginLeft: "6px" }),
  };

  const renderHome = () => (
    <div>
      <div style={{ textAlign: "center", padding: "6px 0 22px" }}>
        <div style={{ fontSize: "56px", animation: "floatUp 4s ease-in-out infinite", display: "block", marginBottom: "12px" }}>⚡</div>
        <h1 style={S.h1}>KITRONIK INVENTORS KIT</h1>
        <p style={{ color: "#445566", fontSize: "11px", letterSpacing: "4px" }}>BBC MICRO:BIT · PYTHON ACADEMY</p>
      </div>

      {!pilotName ? (
        <div style={S.card}>
          <h2 style={S.h2}>🔬 What's your inventor name?</h2>
          <p style={{ color: "#556677", marginBottom: "12px", fontSize: "13px" }}>Every great inventor needs a name, cadet!</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <input style={{ flex: 1, background: "rgba(0,10,28,0.9)", border: "1px solid rgba(0,212,255,0.25)", borderRadius: "8px", padding: "9px 13px", color: "#ddeeff", fontSize: "13px", fontFamily: "inherit", outline: "none" }} placeholder="Your name..." value={nameInput} onChange={e => setNameInput(e.target.value)} onKeyDown={e => e.key === "Enter" && saveName()} />
            <button style={S.btn("green")} onClick={saveName}>Let's Go! ⚡</button>
          </div>
        </div>
      ) : (
        <div style={{ ...S.card, border: "1px solid rgba(0,255,100,0.2)", background: "rgba(0,18,5,0.85)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <div style={{ fontSize: "38px" }}>🧑‍🔬</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "#00ff88", fontSize: "17px", fontWeight: "bold" }}>Welcome back, {pilotName}!</div>
              <div style={{ color: "#446655", fontSize: "12px", marginTop: "4px" }}>Experiments done: <span style={{ color: "#ffcc00" }}>{completedExps.length}</span> / {EXPERIMENTS.length}</div>
            </div>
            <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
              {EXPERIMENTS.map(e => <div key={e.id} title={e.title} style={{ width: 26, height: 26, borderRadius: "50%", background: completedExps.includes(e.id) ? "rgba(0,255,100,0.15)" : "rgba(0,20,50,0.8)", border: `2px solid ${completedExps.includes(e.id) ? "#00ff88" : "#1a3045"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: completedExps.includes(e.id) ? "#00ff88" : "#223344" }}>{completedExps.includes(e.id) ? "✓" : e.id}</div>)}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "12px", marginTop: "4px" }}>
        {[
          { icon: "🔬", t: "10 Experiments", d: "Guided step-by-step from Blocks to Python", pg: "experiments" },
          { icon: "🧲", t: "Electronics Guide", d: "What every component in your kit does", pg: "electronics" },
          { icon: "📦", t: "Kit Contents", d: "Your box inventory and safety tips", pg: "kit" },
          { icon: "🔗", t: "Keep Learning", d: "Links and tips for when you want to go further", pg: "resources" },
          { icon: "🔗", t: "Resources", d: "Best links to keep learning solo", pg: "resources" },
        ].map((item, i) => (
          <div key={i} style={{ ...S.card, cursor: "pointer", textAlign: "center", padding: "18px 12px", transition: "all 0.2s" }}
            onClick={() => setPage(item.pg)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#00d4ff55"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.15)"; e.currentTarget.style.transform = ""; }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{item.icon}</div>
            <div style={{ color: "#00d4ff", fontSize: "12px", fontWeight: "bold", marginBottom: "5px" }}>{item.t}</div>
            <div style={{ color: "#445566", fontSize: "11px", lineHeight: "1.5" }}>{item.d}</div>
          </div>
        ))}
      </div>

      <div style={S.card}>
        <h2 style={S.h2}>📋 How the Kit Works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "12px", marginBottom: "14px" }}>
          {[
            { phase: "Experiments 1–6", style: "BLOCKS", color: "#4499ff", desc: "Drag-and-drop blocks in MakeCode. Build the circuit, snap blocks together, click Download. Great for understanding logic without worrying about typing." },
            { phase: "Experiments 7–10", style: "PYTHON 🐍", color: "#44ff88", desc: "Real Python code in MakeCode's Python editor. Same concepts as the blocks — but now YOU type the code. This is how professional programmers work!" },
          ].map((p, i) => (
            <div key={i} style={{ background: `${p.color}0d`, border: `1px solid ${p.color}2a`, borderRadius: "10px", padding: "14px" }}>
              <div style={{ color: p.color, fontWeight: "bold", fontSize: "13px", marginBottom: "6px" }}>{p.phase}</div>
              <div style={{ background: `${p.color}1a`, borderRadius: "4px", padding: "2px 10px", display: "inline-block", fontSize: "10px", color: p.color, marginBottom: "8px" }}>{p.style}</div>
              <div style={{ color: "#556677", fontSize: "12px", lineHeight: "1.6" }}>{p.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: "11px 14px", background: "rgba(255,200,0,0.05)", border: "1px solid rgba(255,200,0,0.15)", borderRadius: "8px" }}>
          <span style={{ color: "#ccaa00", fontSize: "12px" }}>💡 Pro Tip: </span>
          <span style={{ color: "#556677", fontSize: "11px" }}>In MakeCode, click the <strong style={{ color: "#8899aa" }}>{"{ } Python"}</strong> button at the top to see your Blocks as Python code! Switching back and forth is a great way to learn what the code means.</span>
        </div>
      </div>
    </div>
  );

  const renderExperiments = () => (
    <div>
      <h1 style={S.h1}>🔬 The 10 Experiments</h1>
      <p style={{ color: "#445566", marginBottom: "18px", fontSize: "12px" }}>Do them in order — each builds on the last. Experiments 7–10 are where real Python begins!</p>
      <div style={{ display: "flex", gap: "8px", marginBottom: "18px", flexWrap: "wrap" }}>
        <div style={{ background: "rgba(0,130,255,0.08)", border: "1px solid rgba(0,130,255,0.25)", borderRadius: "16px", padding: "4px 12px", fontSize: "11px", color: "#77aaff" }}>🧱 Blocks — Exp 1–6</div>
        <div style={{ background: "rgba(40,180,40,0.08)", border: "1px solid rgba(40,180,40,0.25)", borderRadius: "16px", padding: "4px 12px", fontSize: "11px", color: "#77ee77" }}>🐍 Python — Exp 7–10</div>
      </div>
      {EXPERIMENTS.map(exp => (
        <div key={exp.id} style={{ ...S.card, cursor: "pointer", padding: "16px", transition: "all 0.2s", borderColor: exp.type === "python" ? "rgba(40,180,40,0.15)" : "rgba(0,212,255,0.15)" }}
          onClick={() => { setSelectedExp(exp); setPage("exp-detail"); setActiveTab("steps"); }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = exp.type === "python" ? "rgba(40,180,40,0.45)" : "rgba(0,130,255,0.45)"; e.currentTarget.style.transform = "translateX(4px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = exp.type === "python" ? "rgba(40,180,40,0.15)" : "rgba(0,212,255,0.15)"; e.currentTarget.style.transform = ""; }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ fontSize: "30px" }}>{exp.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "5px", marginBottom: "4px" }}>
                <span style={{ color: "#99bbcc", fontWeight: "bold", fontSize: "13px" }}>{exp.title}</span>
                <span style={S.tag(exp.type)}>{exp.type === "python" ? "🐍 PYTHON" : "🧱 BLOCKS"}</span>
                {completedExps.includes(exp.id) && <span style={{ background: "rgba(0,255,100,0.08)", border: "1px solid rgba(0,255,100,0.3)", borderRadius: "12px", padding: "1px 8px", fontSize: "10px", color: "#00ff88" }}>✓</span>}
              </div>
              <div style={{ color: "#445566", fontSize: "11px", marginBottom: "6px" }}>{exp.concept}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                {exp.kitUsed.slice(0,3).map((k,i) => <span key={i} style={{ background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.12)", borderRadius: "4px", padding: "1px 7px", fontSize: "9px", color: "#446677" }}>{k}</span>)}
                {exp.kitUsed.length > 3 && <span style={{ color: "#334455", fontSize: "9px", padding: "1px 4px" }}>+{exp.kitUsed.length - 3}</span>}
              </div>
            </div>
            <div style={{ color: "#1a3040", fontSize: "16px" }}>›</div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderExpDetail = () => {
    if (!selectedExp) return null;
    const e = selectedExp;
    return (
      <div>
        <button style={S.btn("")} onClick={() => setPage("experiments")}>← All Experiments</button>
        <div style={{ ...S.card, marginTop: "12px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ fontSize: "44px" }}>{e.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap", marginBottom: "5px" }}>
                <h1 style={{ ...S.h1, marginBottom: 0, fontSize: "18px" }}>{e.title}</h1>
                <span style={S.tag(e.type)}>{e.type === "python" ? "🐍 PYTHON" : "🧱 BLOCKS"}</span>
              </div>
              <div style={{ color: "#aa8822", fontSize: "11px", marginBottom: "7px" }}>Concept: {e.concept}</div>
              <p style={{ color: "#667788", fontSize: "12px", lineHeight: "1.7" }}>{e.description}</p>
            </div>
          </div>
          <div style={{ marginTop: "12px" }}>
            <div style={{ color: "#334455", fontSize: "10px", marginBottom: "5px" }}>🔧 Components needed:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              {e.kitUsed.map((k,i) => <span key={i} style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: "4px", padding: "2px 9px", fontSize: "10px", color: "#4477aa" }}>{k}</span>)}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "5px", marginBottom: "14px", flexWrap: "wrap" }}>
          {[["steps","📋 Steps"],["code","💻 Code"],["explain","🔍 Explain"],["challenge","🏆 Challenge"]].map(([t,l]) => (
            <button key={t} style={{ background: activeTab === t ? "rgba(0,212,255,0.15)" : "rgba(0,10,28,0.7)", border: activeTab === t ? "1px solid #00d4ff66" : "1px solid rgba(0,212,255,0.12)", color: activeTab === t ? "#00d4ff" : "#445566", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontSize: "11px", fontFamily: "inherit", transition: "all 0.15s" }} onClick={() => setActiveTab(t)}>{l}</button>
          ))}
        </div>

        {activeTab === "steps" && (
          <div style={S.card}>
            <h2 style={S.h2}>📋 Step-by-Step Instructions</h2>
            {e.steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "11px", alignItems: "flex-start" }}>
                <div style={{ minWidth: 24, height: 24, background: "rgba(0,212,255,0.1)", border: "1px solid #00d4ff33", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "#00d4ff", fontWeight: "bold" }}>{i+1}</div>
                <p style={{ color: "#7799aa", fontSize: "12px", lineHeight: "1.7", paddingTop: "3px" }}>{step}</p>
              </div>
            ))}
            <div style={{ marginTop: "12px", padding: "10px 13px", background: "rgba(0,100,200,0.05)", border: "1px solid rgba(0,100,200,0.15)", borderRadius: "7px" }}>
              <a href={e.kitronikUrl} target="_blank" rel="noreferrer" style={{ color: "#5577cc", fontSize: "11px", textDecoration: "none" }}>📖 Official Kitronik wiring diagram and guide for this experiment ↗</a>
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div style={S.card}>
            <h2 style={S.h2}>💻 The Code</h2>
            {e.type === "blocks" ? (
              <div style={{ marginBottom: "12px", padding: "9px 13px", background: "rgba(0,130,255,0.05)", border: "1px solid rgba(0,130,255,0.15)", borderRadius: "7px", fontSize: "11px", color: "#5577aa", lineHeight: "1.6" }}>
                <strong style={{ color: "#77aaff" }}>💡 Blocks experiment.</strong> Use the MakeCode block editor at <strong>makecode.microbit.org</strong>. The code below shows what the blocks look like as Python — click the <strong>{"{ }"} Python</strong> button in MakeCode to see this side-by-side!
              </div>
            ) : (
              <div style={{ marginBottom: "12px", padding: "9px 13px", background: "rgba(40,180,40,0.05)", border: "1px solid rgba(40,180,40,0.15)", borderRadius: "7px", fontSize: "11px", color: "#447744", lineHeight: "1.6" }}>
                <strong style={{ color: "#77ee77" }}>🐍 Real Python!</strong> Go to <strong style={{ color: "#8899aa" }}>makecode.microbit.org</strong> → click <strong style={{ color: "#8899aa" }}>{"{ }"} Python</strong> at the top → type this code in → Download → copy the file to your Micro:bit drive. Spacing/indentation matters!
              </div>
            )}
            <div style={S.code}>{e.code}</div>
          </div>
        )}

        {activeTab === "explain" && (
          <div style={S.card}>
            <h2 style={S.h2}>🔍 What Does It All Mean?</h2>
            {e.explain.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "11px", alignItems: "flex-start", background: "rgba(0,212,255,0.03)", borderRadius: "7px", padding: "10px" }}>
                <code style={{ background: "rgba(0,212,255,0.1)", color: "#6dc4dd", borderRadius: "4px", padding: "3px 9px", fontSize: "10px", fontFamily: "'Courier New',monospace", whiteSpace: "nowrap", flexShrink: 0, maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis" }}>{item.part}</code>
                <span style={{ color: "#7799aa", fontSize: "11px", lineHeight: "1.6", paddingTop: "2px" }}>→ {item.meaning}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "challenge" && (
          <div style={{ ...S.card, border: "1px solid rgba(255,200,0,0.2)", background: "rgba(25,15,0,0.85)" }}>
            <h2 style={{ ...S.h2, color: "#ccaa00", borderColor: "rgba(255,200,0,0.15)" }}>🏆 Challenge!</h2>
            <p style={{ color: "#bb9933", lineHeight: "1.8", marginBottom: "14px", fontSize: "13px" }}>{e.challenge}</p>
            <p style={{ color: "#554400", fontSize: "11px", marginBottom: "14px" }}>Stuck? Head to <a href="https://claude.ai" target="_blank" rel="noreferrer" style={{ color: "#ccaa00" }}>claude.ai</a> and ask Claude — describe what you're trying to do and it'll give you a hint!</p>
            {!completedExps.includes(e.id)
              ? <button style={S.btn("green")} onClick={() => completeExp(e.id)}>✅ Mark as Complete!</button>
              : <div style={{ color: "#00ff88", fontSize: "13px" }}>✓ Nailed it! Brilliant work!</div>}
          </div>
        )}
      </div>
    );
  };

  const renderElectronics = () => (
    <div>
      <h1 style={S.h1}>🧲 Electronics Basics</h1>
      <p style={{ color: "#445566", marginBottom: "18px", fontSize: "12px" }}>What every component in your kit does. Refer back here whenever something confuses you!</p>
      {ELECTRONICS_BASICS.map((item, i) => (
        <div key={i} style={S.card}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            <span style={{ fontSize: "26px" }}>{item.icon}</span>
            <h2 style={{ ...S.h2, marginBottom: 0, borderBottom: "none", paddingBottom: 0 }}>{item.title}</h2>
          </div>
          <p style={{ color: "#7799aa", fontSize: "12px", lineHeight: "1.8", marginBottom: "10px" }}>{item.content}</p>
          <div style={{ background: "rgba(255,200,0,0.05)", border: "1px solid rgba(255,200,0,0.15)", borderRadius: "7px", padding: "9px 12px" }}>
            <span style={{ color: "#ccaa00", fontSize: "11px" }}>💡 </span><span style={{ color: "#776633", fontSize: "11px" }}>{item.tip}</span>
          </div>
        </div>
      ))}
    </div>
  );

  const renderKit = () => (
    <div>
      <h1 style={S.h1}>📦 Kit Contents</h1>
      <p style={{ color: "#445566", marginBottom: "18px", fontSize: "12px" }}>Everything in your Kitronik Inventors Kit and what each piece does.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: "10px" }}>
        {KIT_CONTENTS.map((item, i) => (
          <div key={i} style={{ ...S.card, padding: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "7px" }}>
              <span style={{ fontSize: "22px" }}>{item.icon}</span>
              <div>
                <div style={{ color: "#99bbcc", fontSize: "12px", fontWeight: "bold" }}>{item.item}</div>
                <div style={{ color: "#00ff8866", fontSize: "10px" }}>{item.count}</div>
              </div>
            </div>
            <p style={{ color: "#445566", fontSize: "11px", lineHeight: "1.6" }}>{item.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ ...S.card, marginTop: "6px", border: "1px solid rgba(255,80,80,0.18)", background: "rgba(25,0,0,0.75)" }}>
        <h2 style={{ ...S.h2, color: "#ff7777", borderColor: "rgba(255,80,80,0.15)" }}>⚠️ Safety Reminders</h2>
        {["The capacitor has polarity — short/striped leg is NEGATIVE. Reverse it and it can be damaged or even burst","Always use a 47Ω resistor in series with an LED — no resistor = instant burnout","The motor needs a transistor circuit — never connect it directly to a Micro:bit pin","Connect GND last when building, and disconnect it first when changing wiring","Always ask an adult if you're unsure about any connection!"].map((tip, i) => (
          <div key={i} style={{ display: "flex", gap: "9px", marginBottom: "9px", alignItems: "flex-start" }}>
            <span style={{ color: "#dd4444", fontSize: "12px", minWidth: "16px" }}>!</span>
            <span style={{ color: "#885555", fontSize: "12px", lineHeight: "1.6" }}>{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResources = () => (
    <div>
      <h1 style={S.h1}>🔗 Keep Learning</h1>
      <p style={{ color: "#445566", marginBottom: "18px", fontSize: "12px" }}>The best places to carry on when you're ready to go further!</p>
      {RESOURCES.map((r, i) => (
        <div key={i} style={{ ...S.card, display: "flex", alignItems: "flex-start", gap: "12px" }}>
          <span style={{ fontSize: "24px" }}>{r.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#99bbcc", fontWeight: "bold", fontSize: "12px", marginBottom: "4px" }}>{r.name}</div>
            <div style={{ color: "#445566", fontSize: "11px", marginBottom: "7px", lineHeight: "1.5" }}>{r.desc}</div>
            <a href={r.url} target="_blank" rel="noreferrer" style={{ color: "#ccaa0077", fontSize: "10px", textDecoration: "none" }}>{r.url} ↗</a>
          </div>
        </div>
      ))}
      <div style={{ ...S.card, border: "1px solid rgba(0,255,100,0.15)", background: "rgba(0,18,4,0.85)" }}>
        <h2 style={{ ...S.h2, color: "#00cc66", borderColor: "rgba(0,255,100,0.15)" }}>🧠 Tips for Learning Independently</h2>
        {[
          { t: "Change one thing at a time", d: "When debugging, change ONE thing and test. This way you know exactly what fixed it." },
          { t: "Read error messages carefully", d: "Red text tells you the line number and what went wrong. It's Python trying to help you!" },
          { t: "Google is a developer's best friend", d: 'Search "MakeCode Python how to [thing]" — even professional developers do this constantly.' },
          { t: "Use comments to explain your code", d: "Write # notes to yourself in the code. Future you will be grateful when you come back to it later." },
          { t: "Break big problems into tiny steps", d: "Don't write a whole program at once. Get one small thing working, then add the next piece." },
          { t: "Celebrate every win", d: "Every circuit that works and every bug you squash is a real skill. You're learning things most adults can't do!" }
        ].map((tip, i) => (
          <div key={i} style={{ marginBottom: "10px", padding: "9px 13px", background: "rgba(0,255,100,0.03)", borderRadius: "7px" }}>
            <div style={{ color: "#00aa55", fontSize: "12px", fontWeight: "bold", marginBottom: "3px" }}>💡 {tip.t}</div>
            <div style={{ color: "#334433", fontSize: "11px", lineHeight: "1.6" }}>{tip.d}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={S.app}>
      <Stars />
      {toast && <div style={{ position: "fixed", top: "65px", right: "14px", zIndex: 200, background: "linear-gradient(135deg,#002a14,#001a0a)", border: "2px solid #00ff8866", borderRadius: "10px", padding: "12px 20px", fontSize: "13px", color: "#00ff88", animation: "pop 0.35s ease", boxShadow: "0 0 24px rgba(0,255,136,0.25)" }}>{toast}</div>}
      <nav style={S.nav}>
        <div style={S.logo}>⚡ KIT ACADEMY</div>
        {[["home","🏠 Home"],["experiments","🔬 Exp"],["electronics","🧲 Electronics"],["kit","📦 Kit"],["resources","🔗 Resources"]].map(([id,label]) => (
          <button key={id} style={S.navBtn(page === id || (page === "exp-detail" && id === "experiments"))} onClick={() => setPage(id)}>{label}</button>
        ))}
        {pilotName && <div style={{ marginLeft: "auto", color: "#ccaa0066", fontSize: "10px", whiteSpace: "nowrap" }}>🧑‍🔬 {pilotName}</div>}
      </nav>
      <main style={S.main}>
        {page === "home" && renderHome()}
        {page === "experiments" && renderExperiments()}
        {page === "exp-detail" && renderExpDetail()}
        {page === "electronics" && renderElectronics()}
        {page === "kit" && renderKit()}
        {page === "resources" && renderResources()}
      </main>
    </div>
  );
}
