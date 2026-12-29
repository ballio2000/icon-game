input.onButtonPressed(Button.A, function () {
    guess += 1
    if (guess == 3) {
        guess = 0
    }
    music.play(music.tonePlayable(784, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    showGuess()
})
function showGuess () {
    if (guess == 0) {
        basic.showIcon(IconNames.House)
    } else if (guess == 1) {
        basic.showIcon(IconNames.Butterfly)
    } else {
        basic.showIcon(IconNames.Rollerskate)
    }
}
input.onButtonPressed(Button.B, function () {
    if (guess == secret) {
        music.play(music.stringPlayable("- C5 B A G F E D ", 1000), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.Yes)
        basic.showString("HAPPY!")
    } else {
        music.play(music.stringPlayable("C C C C C C C C ", 1000), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.No)
        basic.showString("SAD!")
    }
})
let guess = 0
let secret = 0
secret = randint(0, 2)
showGuess()
