input.onButtonPressed(Button.A, function () {
    music.beginMelody(music.builtInMelody(Melodies.BaDing), MelodyOptions.Once)
pins.servoWritePin(AnalogPin.P0, 89)
    pins.servoWritePin(AnalogPin.P1, 120)
    basic.pause(2000)
    pins.servoWritePin(AnalogPin.P0, 90)
    pins.servoWritePin(AnalogPin.P1, 90)
})
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 4; index++) {
        music.playTone(131, music.beat(BeatFraction.Sixteenth))
    }
    pins.servoWritePin(AnalogPin.P0, 120)
    pins.servoWritePin(AnalogPin.P1, 60)
    basic.pause(2000)
    pins.servoWritePin(AnalogPin.P0, 90)
    pins.servoWritePin(AnalogPin.P1, 90)
})
basic.showIcon(IconNames.Heart)
music.playTone(262, music.beat(BeatFraction.Quarter))
