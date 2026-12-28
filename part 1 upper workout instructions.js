/* ========================================
   ASCEND - UPPER BODY INSTRUCTIONS
   Category: Upper Body
   Exercise-specific execution guides
======================================== */

window.ExerciseInstructions = window.ExerciseInstructions || {};

window.ExerciseInstructions.upperBody = (() => {

  const exercises = {

    "alternating-dumbbell-curl": {
      startingPosition: ["Stand upright holding dumbbells at your sides, palms facing forward."],
      execution: ["Keep one elbow close to your torso.", "Curl one dumbbell toward your shoulder.", "Lower it slowly.", "Repeat with the opposite arm, alternating sides."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid swinging your torso.", "Keep elbows close to your body.", "Use controlled repetitions."]
    },

    "archer-push-up": {
      startingPosition: ["Begin in a wide push-up position with hands spread farther apart than shoulder width."],
      execution: ["Shift your weight toward one hand.", "Bend that elbow while keeping the opposite arm relatively straight.", "Lower your chest toward the bent arm.", "Push back to the center and repeat on the other side."],
      breathing: ["Inhale while lowering","Exhale while pushing up."],
      safetyTips: ["Keep your body aligned.", "Avoid forcing shoulder or wrist range.", "Use a wider or elevated hand position if needed."]
    },

    "arnold-press": {
      startingPosition: ["Sit or stand holding dumbbells in front of your shoulders, palms facing you."],
      execution: ["Brace your core.", "Press the dumbbells upward while rotating your palms forward.", "Extend your arms comfortably overhead.", "Reverse the rotation as you lower the dumbbells."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Avoid excessive lower-back arching.", "Use a comfortable shoulder range.", "Keep the movement controlled."]
    },

    "assisted-dip-machine": {
      startingPosition: ["Position yourself on the assisted dip machine with knees or feet on the assistance platform.","Grip the handles."],
      execution: ["Support your body with your arms.", "Bend your elbows to lower yourself under control.", "Keep your torso stable.", "Press through the handles to return to the top."],
      breathing: ["Inhale while lowering","Exhale while pressing up."],
      safetyTips: ["Select an appropriate assistance level.", "Avoid dropping too deeply.", "Keep shoulders stable."]
    },

    "assisted-pull-up": {
      startingPosition: ["Grip the pull-up bar and position your knees or feet on the machine's assistance platform."],
      execution: ["Begin with arms extended and shoulders engaged.", "Pull your chest toward the bar.", "Bring your elbows down toward your sides.", "Lower yourself slowly to the starting position."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Avoid swinging.", "Use enough assistance to maintain control.", "Do not strain your shoulders."]
    },

    "backpack-biceps-curl": {
      startingPosition: ["Stand upright holding a securely packed backpack by its handle or straps."],
      execution: ["Keep your elbow close to your torso.", "Curl the backpack toward your shoulder.", "Pause briefly.", "Lower it slowly and repeat."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Check that the backpack is securely closed.", "Avoid uneven or shifting loads.", "Do not use a damaged handle."]
    },

    "backpack-row": {
      startingPosition: ["Hold a securely packed backpack.","Hinge forward at your hips with a neutral spine."],
      execution: ["Let the backpack hang below your chest.", "Pull it toward your lower ribs.", "Squeeze your shoulder blades together.", "Lower it slowly."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Keep your back neutral.", "Avoid jerking the backpack.", "Secure the contents before lifting."]
    },

    "band-bicep-curl": {
      startingPosition: ["Stand on the resistance band with feet hip-width apart and hold one end in each hand."],
      execution: ["Keep your elbows close to your sides.", "Curl your hands toward your shoulders against the band's resistance.", "Pause briefly.", "Lower slowly, maintaining band tension."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Inspect the band for damage.", "Keep wrists neutral.", "Avoid leaning backward."]
    },

    "band-chest-press": {
      startingPosition: ["Anchor a resistance band behind you at chest height.","Hold an end in each hand and stand in a stable stance."],
      execution: ["Bring your hands beside your chest.", "Brace your core.", "Press both hands forward until your arms are extended.", "Return slowly without losing control of the band."],
      breathing: ["Exhale while pressing","Inhale while returning."],
      safetyTips: ["Check the anchor before starting.", "Keep shoulders down and controlled.", "Avoid locking your elbows forcefully."]
    },

    "band-external-rotation": {
      startingPosition: ["Anchor a band at elbow height.","Stand sideways to the anchor with your working elbow bent 90 degrees and held against your side."],
      execution: ["Keep your elbow tucked against your torso.", "Rotate your forearm outward against the band.", "Pause briefly.", "Return slowly to the starting position."],
      breathing: ["Breathe steadily throughout."],
      safetyTips: ["Use light resistance.", "Do not rotate your torso.", "Keep your elbow stationary."]
    },

    "band-internal-rotation": {
      startingPosition: ["Anchor a band at elbow height.","Stand sideways to the anchor with your working arm positioned away from it and elbow bent 90 degrees."],
      execution: ["Keep your elbow tucked against your side.", "Rotate your forearm inward toward your abdomen.", "Pause briefly.", "Return slowly against the band's pull."],
      breathing: ["Breathe steadily throughout."],
      safetyTips: ["Use light resistance.", "Keep your shoulder relaxed.", "Avoid twisting your torso."]
    },

    "band-lat-pulldown": {
      startingPosition: ["Anchor a resistance band overhead.","Kneel or sit facing the anchor and hold both ends overhead."],
      execution: ["Begin with arms extended.", "Pull your elbows downward toward your sides.", "Bring your hands toward your upper chest.", "Return slowly overhead."],
      breathing: ["Exhale while pulling down","Inhale while extending."],
      safetyTips: ["Keep your torso stable.", "Avoid leaning excessively backward.", "Use a secure overhead anchor."]
    },

    "band-lateral-raise": {
      startingPosition: ["Stand on the middle of a resistance band and hold an end in each hand at your sides."],
      execution: ["Keep a slight bend in your elbows.", "Raise your arms outward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid shrugging your shoulders.", "Use manageable resistance.", "Do not swing your arms."]
    },

    "band-overhead-press": {
      startingPosition: ["Stand on the resistance band and hold its ends at shoulder height."],
      execution: ["Brace your abdomen.", "Press both hands overhead.", "Extend your arms comfortably.", "Lower slowly to shoulder height."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Keep your ribs down.", "Avoid arching your lower back.", "Use a comfortable shoulder range."]
    },

    "band-pull-apart": {
      startingPosition: ["Stand upright holding a resistance band in front of your chest with arms extended."],
      execution: ["Keep a slight bend in your elbows.", "Pull your hands apart by moving your arms outward.", "Squeeze your shoulder blades together.", "Return slowly."],
      breathing: ["Exhale while pulling apart","Inhale while returning."],
      safetyTips: ["Keep shoulders away from your ears.", "Avoid excessive wrist bending.", "Use controlled band tension."]
    },

    "band-row": {
      startingPosition: ["Secure a resistance band at approximately waist height.","Sit or stand facing the anchor and hold both ends."],
      execution: ["Extend your arms toward the anchor.", "Pull your elbows backward beside your torso.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: ["Exhale while rowing","Inhale while extending."],
      safetyTips: ["Keep your torso stable.", "Avoid shrugging.", "Check the anchor and band condition."]
    },

    "band-tricep-pushdown": {
      startingPosition: ["Anchor a resistance band overhead.","Hold it with both hands and keep your elbows tucked beside your torso."],
      execution: ["Start with elbows bent.", "Push your hands downward until your arms are extended.", "Pause while contracting your triceps.", "Return slowly."],
      breathing: ["Exhale while pushing down","Inhale while returning."],
      safetyTips: ["Keep elbows stationary.", "Avoid leaning your body weight into the movement.", "Use secure anchoring."]
    },

    "barbell-curl": {
      startingPosition: ["Stand upright holding a barbell with an underhand grip, hands approximately shoulder-width apart."],
      execution: ["Keep your elbows close to your sides.", "Curl the bar toward your shoulders.", "Pause briefly.", "Lower the bar under control."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid swinging your hips.", "Keep wrists comfortable.", "Use a manageable load."]
    },

    "barbell-floor-press": {
      startingPosition: ["Lie on the floor beneath a securely positioned barbell.","Grip it slightly wider than shoulder width with feet planted."],
      execution: ["Lower the bar toward your lower chest.", "Allow your upper arms to touch the floor gently.", "Press the bar upward until your arms extend.", "Repeat with control."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a rack with appropriate safety supports or a qualified spotter.", "Avoid bouncing your elbows off the floor.", "Keep wrists stacked over forearms."]
    },

    "barbell-pullover": {
      startingPosition: ["Lie on a bench holding a barbell above your chest with a secure grip and slightly bent elbows."],
      execution: ["Brace your core.", "Move the bar backward in an arc behind your head.", "Lower only as far as your shoulders comfortably allow.", "Bring the bar back above your chest."],
      breathing: ["Inhale while lowering","Exhale while returning."],
      safetyTips: ["Use a light load initially.", "Keep elbows slightly bent.", "Avoid excessive lower-back arching."]
    },

    "bench-dip": {
      startingPosition: ["Sit at the edge of a stable bench with hands beside your hips and fingers facing forward.","Move your hips just off the edge."],
      execution: ["Support your weight through your hands.", "Bend your elbows to lower your body.", "Stop before your shoulders become uncomfortable.", "Press through your palms to rise."],
      breathing: ["Inhale while lowering","Exhale while pressing up."],
      safetyTips: ["Use a stable bench.", "Avoid excessive shoulder extension.", "Keep the movement shallow if necessary."]
    },

    "bench-press": {
      startingPosition: ["Lie on a flat bench with feet planted.","Grip the bar slightly wider than shoulder width and position it above your chest."],
      execution: ["Unrack the bar with control.", "Lower it toward your mid-to-lower chest.", "Keep your elbows at a comfortable angle.", "Press upward until your arms extend."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a spotter or safety arms.", "Keep your feet grounded.", "Avoid bouncing the bar off your chest."]
    },

    "bent-over-row": {
      startingPosition: ["Hold a barbell with an overhand grip.","Hinge at your hips, bend your knees slightly and keep your back neutral."],
      execution: ["Allow the bar to hang below your shoulders.", "Pull it toward your lower ribs or abdomen.", "Squeeze your shoulder blades together.", "Lower the bar slowly."],
      breathing: ["Exhale while rowing","Inhale while lowering."],
      safetyTips: ["Maintain your hip hinge.", "Avoid rounding your back.", "Do not jerk the bar upward."]
    },

    "biceps-curl": {
      startingPosition: ["Stand upright with arms at your sides and palms facing forward."],
      execution: ["Bend your elbows to bring your hands toward your shoulders.", "Keep your upper arms relatively still.", "Pause briefly.", "Lower your hands slowly."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid body swinging.", "Keep wrists aligned.", "Use controlled repetitions."]
    },

    "cable-crossover": {
      startingPosition: ["Stand between two cable stations with handles set above shoulder height.","Hold one handle in each hand."],
      execution: ["Step forward into a stable staggered stance.", "Bring your hands forward and downward in a wide arc.", "Allow your hands to meet or cross slightly in front of your torso.", "Return slowly until your chest is stretched comfortably."],
      breathing: ["Exhale while bringing the handles together","Inhale while opening."],
      safetyTips: ["Keep elbows slightly bent.", "Avoid excessive shoulder stretching.", "Use symmetrical, controlled movement."]
    },

    "cable-curl": {
      startingPosition: ["Stand facing a low cable pulley holding a straight or suitable curl attachment with an underhand grip."],
      execution: ["Keep elbows close to your sides.", "Curl the attachment toward your shoulders.", "Pause briefly.", "Lower slowly until your arms are extended comfortably."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid leaning backward.", "Keep wrists neutral.", "Maintain constant control of the cable."]
    },

    "cable-external-rotation": {
      startingPosition: ["Set a cable at elbow height.","Stand sideways with the working arm farther from the machine and elbow bent 90 degrees."],
      execution: ["Keep your elbow tucked against your side.", "Rotate your forearm outward against the cable.", "Pause briefly.", "Return slowly."],
      breathing: ["Breathe steadily throughout."],
      safetyTips: ["Use very light resistance.", "Keep your torso still.", "Avoid forcing shoulder rotation."]
    },

    "cable-fly-high-to-low": {
      startingPosition: ["Set both cable pulleys above shoulder height.","Stand between them holding the handles."],
      execution: ["Step forward into a stable stance.", "Keep a slight bend in your elbows.", "Sweep both arms downward and inward toward your lower chest or abdomen.", "Return slowly to the starting position."],
      breathing: ["Exhale while bringing the handles down and together","Inhale while opening."],
      safetyTips: ["Avoid locking your elbows.", "Keep your shoulders controlled.", "Do not use excessive weight."]
    },

    "cable-fly-low-to-high": {
      startingPosition: ["Set both cable pulleys near floor level.","Stand between them holding the handles."],
      execution: ["Step forward into a stable stance.", "Keep a slight bend in your elbows.", "Sweep your arms upward and inward toward upper chest height.", "Return slowly to the starting position."],
      breathing: ["Exhale while raising the handles","Inhale while lowering."],
      safetyTips: ["Avoid shrugging your shoulders.", "Keep your ribs controlled.", "Use a comfortable range of motion."]
    },

    "cable-front-raise": {
      startingPosition: ["Stand facing away from a low cable pulley holding the handle in one or both hands."],
      execution: ["Begin with your hand near your thigh.", "Raise your arm forward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid leaning backward.", "Do not raise beyond a comfortable range.", "Use light, controlled resistance."]
    },

    "cable-internal-rotation": {
      startingPosition: ["Set a cable at elbow height.","Stand sideways with the working arm nearest the machine and elbow bent 90 degrees."],
      execution: ["Keep your elbow against your side.", "Rotate your forearm inward across your abdomen.", "Pause briefly.", "Return slowly against the cable's pull."],
      breathing: ["Breathe steadily throughout."],
      safetyTips: ["Use light resistance.", "Keep your shoulder relaxed.", "Avoid rotating your torso."]
    },

    "cable-lateral-raise": {
      startingPosition: ["Stand sideways to a low cable pulley and hold its handle with the outside hand."],
      execution: ["Begin with your hand near your thigh.", "Raise your arm outward to approximately shoulder height.", "Pause briefly.", "Lower slowly across your body."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid shrugging.", "Keep a slight elbow bend.", "Use light resistance."]
    },

    "cable-overhead-triceps-extension": {
      startingPosition: ["Face away from a low cable pulley with the attachment held behind your head.","Keep elbows bent and pointing forward."],
      execution: ["Brace your core.", "Extend your elbows to move your hands overhead and forward.", "Pause with arms extended.", "Bend your elbows slowly to return."],
      breathing: ["Exhale while extending","Inhale while bending."],
      safetyTips: ["Keep upper arms relatively stationary.", "Avoid arching your back.", "Use a comfortable shoulder position."]
    },

    "cable-shrug": {
      startingPosition: ["Stand facing a low cable pulley holding the attachment with arms extended in front of your thighs."],
      execution: ["Keep your arms straight but relaxed.", "Raise your shoulders toward your ears.", "Pause briefly.", "Lower your shoulders slowly."],
      breathing: ["Exhale while shrugging","Inhale while lowering."],
      safetyTips: ["Avoid rolling your shoulders.", "Keep your neck neutral.", "Do not use momentum."]
    },

    "cable-triceps-kickback": {
      startingPosition: ["Stand facing a low cable pulley, hinge forward slightly and hold the handle with one hand.","Keep your elbow bent beside your torso."],
      execution: ["Keep your upper arm stationary.", "Extend your forearm backward until your arm is straight.", "Contract your triceps briefly.", "Bend your elbow slowly."],
      breathing: ["Exhale while extending","Inhale while returning."],
      safetyTips: ["Keep your back neutral.", "Avoid swinging your upper arm.", "Use manageable resistance."]
    },

    "cable-upright-row": {
      startingPosition: ["Stand facing a low cable pulley holding a straight bar or suitable attachment with hands close together."],
      execution: ["Begin with arms extended in front of your thighs.", "Pull the attachment upward along your torso.", "Allow your elbows to move outward.", "Stop at a comfortable height and lower slowly."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Avoid forcing a high elbow position.", "Use a comfortable grip width.", "Stop if you feel shoulder impingement or pain."]
    },

    "chin-up": {
      startingPosition: ["Grip a pull-up bar with an underhand grip, hands approximately shoulder-width apart.","Hang with arms extended."],
      execution: ["Engage your shoulders and brace your core.", "Pull your body upward by driving your elbows down.", "Bring your chin above the bar if comfortable.", "Lower yourself slowly to the starting position."],
      breathing: ["Exhale while pulling up","Inhale while lowering."],
      safetyTips: ["Avoid swinging or kicking.", "Use assistance if needed.", "Do not force your shoulders into an uncomfortable range."]
    },

    "close-grip-bench-press": {
      startingPosition: ["Lie on a flat bench with feet planted.","Grip the bar slightly narrower than shoulder width."],
      execution: ["Unrack the bar carefully.", "Lower it toward your lower chest while keeping elbows closer to your torso.", "Press upward until your arms extend.", "Repeat with control."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a spotter or safety arms.", "Keep wrists aligned with forearms.", "Avoid making your grip excessively narrow."]
    },

    "concentration-curl": {
      startingPosition: ["Sit on a bench with legs apart.","Hold a dumbbell in one hand and brace your upper arm against your inner thigh."],
      execution: ["Start with your arm extended comfortably.", "Curl the dumbbell toward your shoulder.", "Squeeze your biceps briefly.", "Lower the weight slowly."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Keep your upper arm supported.", "Avoid swinging the weight.", "Use a manageable load."]
    },

    "cross-body-hammer-curl": {
      startingPosition: ["Stand upright holding dumbbells at your sides with palms facing inward."],
      execution: ["Keep one elbow close to your torso.", "Curl the dumbbell diagonally toward the opposite shoulder.", "Lower it slowly.", "Repeat with the other arm."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Keep wrists neutral.", "Avoid rotating your torso.", "Use controlled movement."]
    },

    "decline-bench-press": {
      startingPosition: ["Lie on a decline bench with feet secured.","Grip the bar slightly wider than shoulder width."],
      execution: ["Unrack the bar with control.", "Lower it toward your lower chest.", "Press the bar upward until your arms extend.", "Return it safely to the rack."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a spotter or safety supports.", "Secure your feet before lifting.", "Avoid bouncing the bar."]
    },

    "decline-dumbbell-press": {
      startingPosition: ["Lie on a decline bench holding dumbbells above your chest with palms facing forward."],
      execution: ["Lower the dumbbells toward the sides of your lower chest.", "Keep your elbows at a comfortable angle.", "Press the dumbbells upward.", "Bring them together gently without striking them."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a secure bench setup.", "Avoid excessive shoulder depth.", "Choose weights you can control."]
    },

    "diamond-push-up": {
      startingPosition: ["Begin in a push-up position with hands close together beneath your chest, thumbs and index fingers forming a diamond shape."],
      execution: ["Brace your core and keep your body aligned.", "Bend your elbows to lower your chest toward your hands.", "Press through your palms to return to the top."],
      breathing: ["Inhale while lowering","Exhale while pushing up."],
      safetyTips: ["Keep wrists comfortable.", "Use an elevated surface if the movement is too difficult.", "Avoid allowing your hips to sag."]
    },

    "dips": {
      startingPosition: ["Support yourself on parallel bars with arms extended and shoulders stable."],
      execution: ["Bend your elbows to lower your body slowly.", "Keep your torso controlled.", "Stop at a comfortable depth.", "Press through your hands to return to the top."],
      breathing: ["Inhale while lowering","Exhale while pressing up."],
      safetyTips: ["Avoid excessive shoulder depth.", "Use an assisted variation if needed.", "Do not swing or bounce."]
    },

    "dumbbell-bench-press": {
      startingPosition: ["Lie on a flat bench holding dumbbells above your chest with palms facing forward."],
      execution: ["Lower both dumbbells toward the sides of your chest.", "Keep your wrists stacked over your elbows.", "Press the dumbbells upward.", "Return to the starting position with control."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Keep your feet planted.", "Avoid dropping the dumbbells.", "Use a spotter when lifting heavy weights."]
    },

    "dumbbell-bent-over-row": {
      startingPosition: ["Hold a dumbbell in each hand.","Hinge forward at your hips with knees slightly bent and back neutral."],
      execution: ["Allow the dumbbells to hang below your shoulders.", "Pull them toward your waist.", "Squeeze your shoulder blades together.", "Lower the dumbbells slowly."],
      breathing: ["Exhale while rowing","Inhale while lowering."],
      safetyTips: ["Maintain a neutral spine.", "Avoid twisting your torso.", "Use controlled repetitions."]
    },

    "dumbbell-curl": {
      startingPosition: ["Stand upright holding a dumbbell in each hand with palms facing forward."],
      execution: ["Keep your elbows near your sides.", "Curl both dumbbells toward your shoulders.", "Pause briefly.", "Lower the weights slowly."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid swinging your torso.", "Keep wrists aligned.", "Use weights you can control."]
    },

    "dumbbell-fly": {
      startingPosition: ["Lie on a flat bench holding dumbbells above your chest with palms facing each other and elbows slightly bent."],
      execution: ["Open your arms outward in a wide arc.", "Lower until you feel a comfortable chest stretch.", "Bring the dumbbells back together above your chest.", "Keep the elbow bend consistent."],
      breathing: ["Inhale while opening","Exhale while bringing the weights together."],
      safetyTips: ["Use lighter weights than your press.", "Avoid lowering beyond comfortable shoulder range.", "Keep a slight bend in your elbows."]
    },

    "dumbbell-front-raise": {
      startingPosition: ["Stand upright holding dumbbells in front of your thighs with palms facing your body."],
      execution: ["Keep a slight bend in your elbows.", "Raise the dumbbells forward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid swinging.", "Keep your shoulders relaxed.", "Use light weights."]
    },

    "dumbbell-hammer-curl": {
      startingPosition: ["Stand upright holding dumbbells at your sides with palms facing inward."],
      execution: ["Keep your elbows close to your torso.", "Curl both dumbbells toward your shoulders without rotating your wrists.", "Pause briefly.", "Lower slowly."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Keep wrists neutral.", "Avoid swinging your body.", "Use a manageable load."]
    },

    "dumbbell-incline-bench-press": {
      startingPosition: ["Lie on an incline bench holding dumbbells above your upper chest with palms facing forward."],
      execution: ["Lower the dumbbells toward your upper chest.", "Keep your elbows at a comfortable angle.", "Press upward until your arms extend.", "Lower with control."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Set the bench at a moderate incline.", "Avoid excessive shoulder stretching.", "Keep your feet planted."]
    },

    "dumbbell-incline-fly": {
      startingPosition: ["Lie on an incline bench holding dumbbells above your upper chest with palms facing each other."],
      execution: ["Keep your elbows slightly bent.", "Open your arms outward in a controlled arc.", "Stop when you feel a comfortable stretch.", "Bring the dumbbells back together above your chest."],
      breathing: ["Inhale while opening","Exhale while closing."],
      safetyTips: ["Use light weights.", "Avoid excessive shoulder depth.", "Keep the elbow bend consistent."]
    },

    "dumbbell-lateral-raise": {
      startingPosition: ["Stand upright holding dumbbells at your sides with palms facing inward."],
      execution: ["Keep a slight bend in your elbows.", "Raise both arms outward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid shrugging your shoulders.", "Do not swing the weights.", "Use light, controlled resistance."]
    },

    "dumbbell-overhead-press": {
      startingPosition: ["Sit or stand holding dumbbells at shoulder height with palms facing forward or slightly inward."],
      execution: ["Brace your core.", "Press both dumbbells overhead.", "Extend your arms comfortably.", "Lower slowly to shoulder height."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Avoid excessive lower-back arching.", "Keep your ribs controlled.", "Use a comfortable shoulder range."]
    },

    "dumbbell-pullover": {
      startingPosition: ["Lie across or along a bench holding one dumbbell securely above your chest with both hands."],
      execution: ["Keep your elbows slightly bent.", "Move the dumbbell backward in an arc behind your head.", "Lower only as far as your shoulders comfortably allow.", "Bring it back above your chest."],
      breathing: ["Inhale while lowering","Exhale while returning."],
      safetyTips: ["Hold the dumbbell securely.", "Use a light load initially.", "Avoid excessive lower-back arching."]
    },

    "dumbbell-rear-delt-fly": {
      startingPosition: ["Hold dumbbells and hinge forward at your hips with a neutral spine.","Let your arms hang beneath your shoulders."],
      execution: ["Keep a slight bend in your elbows.", "Raise your arms outward to the sides.", "Squeeze your upper back briefly.", "Lower the dumbbells slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid swinging.", "Keep your neck neutral.", "Use light weights."]
    },

    "dumbbell-row": {
      startingPosition: ["Place one hand and knee on a stable bench.","Hold a dumbbell in the opposite hand with your back neutral."],
      execution: ["Allow the dumbbell to hang below your shoulder.", "Pull it toward your hip.", "Keep your elbow close to your torso.", "Lower slowly and repeat."],
      breathing: ["Exhale while rowing","Inhale while lowering."],
      safetyTips: ["Keep your back neutral.", "Avoid rotating your torso.", "Use a stable bench."]
    },

    "dumbbell-shrug": {
      startingPosition: ["Stand upright holding dumbbells at your sides with arms extended."],
      execution: ["Raise your shoulders toward your ears.", "Pause briefly at the top.", "Lower your shoulders slowly."],
      breathing: ["Exhale while shrugging","Inhale while lowering."],
      safetyTips: ["Avoid rolling your shoulders.", "Keep your neck neutral.", "Do not use momentum.", "Avoid excessively heavy weights."]
    },

    "dumbbell-skull-crusher": {
      startingPosition: ["Lie on a bench holding dumbbells above your chest with palms facing each other."],
      execution: ["Bend your elbows to lower the dumbbells toward the sides of your head.", "Keep your upper arms relatively still.", "Extend your elbows to return the weights above your chest."],
      breathing: ["Inhale while lowering","Exhale while extending."],
      safetyTips: ["Use manageable weights.", "Keep the dumbbells under control.", "Avoid lowering toward your face."]
    },

    "dumbbell-triceps-extension": {
      startingPosition: ["Stand or sit holding one dumbbell overhead with both hands, or use a dumbbell in one hand."],
      execution: ["Keep your upper arms near your head.", "Bend your elbows to lower the dumbbell behind your head.", "Extend your elbows to raise it overhead.", "Repeat slowly."],
      breathing: ["Inhale while lowering","Exhale while extending."],
      safetyTips: ["Avoid arching your back.", "Keep elbows comfortably positioned.", "Use a secure grip."]
    },

    "face-pull": {
      startingPosition: ["Set a cable rope attachment around upper-chest or face height.","Hold both ends with palms facing inward."],
      execution: ["Step back until the cable is taut.", "Pull the rope toward your face.", "Separate your hands as your elbows move outward.", "Return slowly with control."],
      breathing: ["Exhale while pulling","Inhale while returning."],
      safetyTips: ["Keep your shoulders down.", "Avoid leaning backward.", "Use moderate resistance."]
    },

    "front-raise": {
      startingPosition: ["Stand upright with arms resting in front of your thighs."],
      execution: ["Raise your arms forward to approximately shoulder height.", "Pause briefly.", "Lower them slowly."],
      breathing: ["Exhale while raising","Inhale while lowering."],
      safetyTips: ["Avoid swinging.", "Keep your shoulders relaxed.", "Use a comfortable range."]
    },

    "hammer-curl": {
      startingPosition: ["Stand upright with arms at your sides and palms facing inward."],
      execution: ["Bend your elbows to curl your hands toward your shoulders.", "Keep palms facing each other.", "Lower slowly."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Keep elbows close to your torso.", "Avoid swinging.", "Maintain neutral wrists."]
    },

    "incline-bench-press": {
      startingPosition: ["Lie on an incline bench beneath a securely racked barbell.","Grip slightly wider than shoulder width."],
      execution: ["Unrack the bar carefully.", "Lower it toward your upper chest.", "Press upward until your arms extend.", "Return the bar safely to the rack."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Use a spotter or safety supports.", "Keep feet planted.", "Avoid bouncing the bar."]
    },

    "incline-dumbbell-curl": {
      startingPosition: ["Sit on an incline bench with your back supported and dumbbells hanging at your sides."],
      execution: ["Keep your upper arms still.", "Curl the dumbbells toward your shoulders.", "Squeeze your biceps briefly.", "Lower slowly to the starting position."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Use a manageable load.", "Avoid swinging your arms.", "Do not force your shoulders into an uncomfortable stretch."]
    },

    "inverted-row": {
      startingPosition: ["Position yourself beneath a secure horizontal bar.","Grip it and extend your body with heels on the floor."],
      execution: ["Keep your body straight.", "Pull your chest toward the bar.", "Squeeze your shoulder blades together.", "Lower yourself slowly."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Check that the bar is secure.", "Keep hips from sagging.", "Adjust body angle to match your strength."]
    },

    "landmine-press": {
      startingPosition: ["Stand in a staggered stance holding the end of a secured landmine bar at shoulder height."],
      execution: ["Brace your core.", "Press the bar forward and upward.", "Extend your arm comfortably.", "Lower the bar slowly to shoulder height."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Check the landmine attachment.", "Avoid twisting your torso.", "Use a comfortable shoulder range."]
    },

    "lat-pulldown": {
      startingPosition: ["Sit at the lat-pulldown station with thighs secured beneath the pads.","Grip the bar slightly wider than shoulder width."],
      execution: ["Begin with arms extended overhead.", "Pull the bar toward your upper chest.", "Drive your elbows down and back.", "Return the bar slowly overhead."],
      breathing: ["Exhale while pulling down","Inhale while returning."],
      safetyTips: ["Avoid pulling the bar behind your neck.", "Keep your torso stable.", "Do not use momentum."]
    },

    "machine-chest-press": {
      startingPosition: ["Adjust the seat so the handles are around mid-chest height.","Sit with your back supported and grip the handles."],
      execution: ["Press the handles forward until your arms extend comfortably.", "Pause briefly.", "Return slowly until your elbows move behind your torso only as far as comfortable."],
      breathing: ["Exhale while pressing","Inhale while returning."],
      safetyTips: ["Adjust the machine to fit your body.", "Keep your back supported.", "Avoid forcefully locking your elbows."]
    },

    "machine-chest-fly": {
      startingPosition: ["Sit with your back supported and elbows or hands positioned against the machine pads."],
      execution: ["Bring your arms together in front of your chest.", "Squeeze your chest briefly.", "Open your arms slowly until you feel a comfortable stretch."],
      breathing: ["Exhale while bringing your arms together","Inhale while opening."],
      safetyTips: ["Avoid excessive shoulder stretch.", "Keep your back supported.", "Use a manageable resistance."]
    },

    "machine-shoulder-press": {
      startingPosition: ["Adjust the seat so the handles begin around shoulder height.","Sit with your back supported."],
      execution: ["Grip the handles and brace your core.", "Press upward until your arms extend comfortably.", "Lower slowly to the starting position."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Avoid arching your lower back.", "Keep your wrists aligned.", "Adjust the seat before starting."]
    },

    "pec-deck": {
      startingPosition: ["Sit with your back supported and forearms or hands positioned against the machine pads."],
      execution: ["Bring the pads together in front of your chest.", "Squeeze briefly.", "Open your arms slowly to a comfortable stretch."],
      breathing: ["Exhale while closing","Inhale while opening."],
      safetyTips: ["Keep shoulders down.", "Avoid excessive stretching.", "Use controlled movement."]
    },

    "preacher-curl": {
      startingPosition: ["Sit at a preacher bench with upper arms resting on the pad.","Hold the bar or dumbbells with an underhand grip."],
      execution: ["Begin with elbows slightly bent.", "Curl the weight toward your shoulders.", "Pause briefly.", "Lower slowly without locking your elbows."],
      breathing: ["Exhale while curling","Inhale while lowering."],
      safetyTips: ["Avoid fully locking your elbows at the bottom.", "Use a manageable load.", "Keep upper arms supported."]
    },

    "pull-up": {
      startingPosition: ["Grip a pull-up bar with an overhand grip slightly wider than shoulder width.","Hang with arms extended."],
      execution: ["Engage your shoulders and brace your core.", "Pull your body upward by driving your elbows down.", "Bring your chin above the bar if comfortable.", "Lower slowly to the starting position."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Avoid swinging.", "Use assistance if needed.", "Stop if you feel shoulder pain."]
    },

    "push-up": {
      startingPosition: ["Place your hands slightly wider than shoulder width on the floor.","Extend your legs behind you and keep your body straight."],
      execution: ["Brace your core and glutes.", "Bend your elbows to lower your chest toward the floor.", "Keep your body aligned.", "Push through your palms to return to the starting position."],
      breathing: ["Inhale while lowering","Exhale while pushing up."],
      safetyTips: ["Avoid letting your hips sag.", "Keep wrists comfortable.", "Use an incline variation if needed."]
    },

    "reverse-grip-lat-pulldown": {
      startingPosition: ["Sit at the lat-pulldown station with thighs secured.","Grip the bar with an underhand grip around shoulder width."],
      execution: ["Begin with arms extended overhead.", "Pull the bar toward your upper chest.", "Keep elbows close to your torso.", "Return slowly overhead."],
      breathing: ["Exhale while pulling","Inhale while returning."],
      safetyTips: ["Keep your torso stable.", "Avoid leaning excessively backward.", "Use controlled resistance."]
    },

    "reverse-grip-triceps-pushdown": {
      startingPosition: ["Stand facing a high cable pulley and hold a straight bar with an underhand grip."],
      execution: ["Keep elbows close to your sides.", "Extend your elbows to push the bar downward.", "Pause briefly.", "Return slowly to the starting position."],
      breathing: ["Exhale while pushing down","Inhale while returning."],
      safetyTips: ["Keep wrists comfortable.", "Avoid swinging your torso.", "Use manageable resistance."]
    },

    "rope-triceps-pushdown": {
      startingPosition: ["Stand facing a high cable pulley holding both ends of a rope attachment."],
      execution: ["Keep elbows tucked beside your torso.", "Push the rope downward until your arms extend.", "Separate the rope ends slightly at the bottom.", "Return slowly."],
      breathing: ["Exhale while pushing down","Inhale while returning."],
      safetyTips: ["Keep elbows stationary.", "Avoid leaning your body weight into the movement.", "Use controlled resistance."]
    },

    "seated-cable-row": {
      startingPosition: ["Sit at the cable row station with feet on the platform and knees slightly bent.","Hold the attachment with arms extended."],
      execution: ["Sit tall and brace your core.", "Pull the handle toward your lower abdomen.", "Squeeze your shoulder blades together.", "Extend your arms slowly without rounding your back."],
      breathing: ["Exhale while rowing","Inhale while extending."],
      safetyTips: ["Avoid excessive torso swinging.", "Keep your back neutral.", "Do not jerk the cable."]
    },

    "seated-dumbbell-shoulder-press": {
      startingPosition: ["Sit on a bench with back support and hold dumbbells at shoulder height."],
      execution: ["Brace your core.", "Press the dumbbells overhead.", "Extend your arms comfortably.", "Lower slowly to shoulder height."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Keep your back against the bench.", "Avoid excessive lower-back arching.", "Use a manageable load."]
    },

    "shoulder-press": {
      startingPosition: ["Stand or sit holding a barbell or dumbbells at shoulder height."],
      execution: ["Brace your core.", "Press the weight overhead.", "Extend your arms comfortably.", "Lower under control."],
      breathing: ["Exhale while pressing","Inhale while lowering."],
      safetyTips: ["Avoid arching your lower back.", "Keep your wrists aligned.", "Use a stable stance."]
    },

    "skull-crusher": {
      startingPosition: ["Lie on a bench holding a barbell or EZ bar above your chest with arms extended."],
      execution: ["Keep your upper arms relatively still.", "Bend your elbows to lower the bar toward your forehead or just behind your head.", "Extend your elbows to return to the starting position."],
      breathing: ["Inhale while lowering","Exhale while extending."],
      safetyTips: ["Use a manageable load.", "Keep the bar under control.", "Avoid lowering directly onto your face."]
    },

    "smith-machine-bench-press": {
      startingPosition: ["Lie on a flat bench beneath the Smith machine bar.","Position your hands slightly wider than shoulder width."],
      execution: ["Unlock the bar carefully.", "Lower it toward your mid-chest.", "Press upward until your arms extend.", "Secure the bar on the hooks after finishing."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Set the safety stops.", "Check the bench and bar position.", "Avoid bouncing the bar."]
    },

    "smith-machine-incline-bench-press": {
      startingPosition: ["Position an incline bench beneath the Smith machine bar and grip slightly wider than shoulder width."],
      execution: ["Unlock the bar.", "Lower it toward your upper chest.", "Press upward with control.", "Secure the bar on the hooks after completing your set."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Set safety stops before lifting.", "Keep feet planted.", "Use a comfortable bench angle."]
    },

    "standing-cable-row": {
      startingPosition: ["Stand facing a cable pulley set around waist height.","Hold the handle with both hands and step back until the cable is taut."],
      execution: ["Brace your core and maintain a slight knee bend.", "Pull the handle toward your abdomen.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: ["Exhale while rowing","Inhale while extending."],
      safetyTips: ["Avoid leaning backward.", "Keep your spine neutral.", "Use a stable stance."]
    },

    "triceps-dip": {
      startingPosition: ["Support yourself on parallel bars with arms extended and shoulders stable."],
      execution: ["Bend your elbows to lower your body under control.", "Keep your torso stable.", "Stop at a comfortable depth.", "Press through your hands to return to the top."],
      breathing: ["Inhale while lowering","Exhale while pressing."],
      safetyTips: ["Avoid excessive shoulder depth.", "Use assistance if needed.", "Do not bounce at the bottom."]
    },

    "triceps-extension": {
      startingPosition: ["Stand or sit holding a dumbbell or suitable attachment with elbows bent."],
      execution: ["Keep your upper arms relatively stationary.", "Extend your elbows to straighten your arms.", "Pause briefly.", "Bend your elbows slowly to return."],
      breathing: ["Exhale while extending","Inhale while lowering."],
      safetyTips: ["Avoid arching your back.", "Keep wrists aligned.", "Use a manageable load."]
    },

    "triceps-kickback": {
      startingPosition: ["Hold a dumbbell in one hand and hinge forward at your hips.","Keep your upper arm close to your torso with elbow bent."],
      execution: ["Keep your upper arm stationary.", "Straighten your elbow to move the dumbbell backward.", "Pause while contracting your triceps.", "Bend your elbow slowly to return."],
      breathing: ["Exhale while extending","Inhale while returning."],
      safetyTips: ["Maintain a neutral spine.", "Avoid swinging your upper arm.", "Use a light, controlled weight."]
    },

    "upright-row": {
      startingPosition: ["Stand upright holding a barbell or dumbbells in front of your thighs with a comfortable grip."],
      execution: ["Pull the weight upward along your torso.", "Allow your elbows to move outward.", "Stop at a comfortable height.", "Lower slowly."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Avoid forcing your elbows too high.", "Use a comfortable grip width.", "Stop if you feel shoulder discomfort."]
    },

    "wide-grip-pull-up": {
      startingPosition: ["Grip a pull-up bar wider than shoulder width with palms facing away.","Hang with arms extended."],
      execution: ["Engage your shoulders and brace your core.", "Pull your body upward by driving your elbows down.", "Raise your chin toward the bar as far as comfortable.", "Lower slowly."],
      breathing: ["Exhale while pulling","Inhale while lowering."],
      safetyTips: ["Avoid an excessively wide grip.", "Do not swing.", "Use assistance if needed."]
    },

    "wide-grip-seated-row": {
      startingPosition: ["Sit at a cable row station with feet supported and hold a wide-grip attachment."],
      execution: ["Sit tall with arms extended.", "Pull the attachment toward your upper abdomen.", "Move your elbows outward comfortably.", "Return slowly."],
      breathing: ["Exhale while rowing","Inhale while extending."],
      safetyTips: ["Keep your back neutral.", "Avoid excessive torso movement.", "Use controlled resistance."]
    },

    "wide-grip-lat-pulldown": {
      startingPosition: ["Sit at the lat-pulldown station with thighs secured and grip the bar wider than shoulder width."],
      execution: ["Begin with arms extended overhead.", "Pull the bar toward your upper chest.", "Drive your elbows downward.", "Return slowly overhead."],
      breathing: ["Exhale while pulling","Inhale while returning."],
      safetyTips: ["Pull in front of your head, not behind your neck.", "Avoid an excessively wide grip.", "Keep your torso stable."]
    },

    "dumbbell-reverse-wrist-curl": {
      startingPosition: ["Sit with your forearm supported on your thigh or a bench, palm facing downward and wrist just beyond the edge.","Hold a light dumbbell."],
      execution: ["Lower your wrist gently, then raise the back of your hand toward your forearm.","Pause briefly and lower under control."],
      breathing: ["Exhale as you raise the wrist and inhale as you lower it."],
      safetyTips: ["Use a light weight and avoid moving your forearm.","Stop if you experience wrist pain or tingling."]
    },

    "dumbbell-scaption": {
      startingPosition: ["Stand upright holding light dumbbells at your sides with your palms facing inward."],
      execution: ["Raise both arms diagonally forward, slightly outward from your body, with thumbs pointing upward.","Lift to a comfortable height, then lower slowly."],
      breathing: ["Exhale as you raise your arms and inhale as you lower them."],
      safetyTips: ["Use light weights and avoid shrugging your shoulders.","Stop at shoulder height or earlier if you feel discomfort."]
    },

    "dumbbell-upright-row": {
      startingPosition: ["Stand upright holding a dumbbell in each hand in front of your thighs, with your hands around shoulder-width apart."],
      execution: ["Pull the dumbbells upward close to your body by bending your elbows outward.","Stop at a comfortable height, then lower slowly."],
      breathing: ["Exhale as you lift and inhale as you lower the dumbbells."],
      safetyTips: ["Use a comfortable grip and avoid pulling your elbows excessively high.","Stop if you experience shoulder pinching or pain."]
    },

    "dumbbell-wrist-curl": {
      startingPosition: ["Sit with your forearm supported on your thigh or a bench, palm facing upward and wrist just beyond the edge.","Hold a light dumbbell."],
      execution: ["Lower your wrist gently, then curl your palm upward toward your forearm.","Pause briefly and lower under control."],
      breathing: ["Exhale as you curl your wrist upward and inhale as you lower it."],
      safetyTips: ["Keep your forearm stationary and use a light weight.","Avoid excessive wrist movement or training through pain."]
    },

    "lateral-neck-raise": {
      startingPosition: ["Stand or sit upright with your head in a neutral position.","If using resistance, position it gently against the side of your head."],
      execution: ["Gently tilt your head sideways against the resistance, then return to neutral under control.","Complete the movement on the opposite side."],
      breathing: ["Breathe slowly and naturally throughout the movement."],
      safetyTips: ["Use very light resistance or bodyweight only.","Keep the movement small and controlled.","Stop if you experience pain, dizziness or tingling."]
    },

    "neck-extension": {
      startingPosition: ["Sit or stand upright with your head facing forward and shoulders relaxed."],
      execution: ["Gently move your head backward against light resistance if available, keeping the movement controlled.","Return to a neutral position."],
      breathing: ["Breathe normally throughout the movement."],
      safetyTips: ["Use bodyweight or very light resistance.","Avoid forcing your head backward or compressing your neck.","Stop if you experience pain, dizziness or unusual symptoms."]
    },

    "neck-flexion": {
      startingPosition: ["Sit or stand upright with your head facing forward and shoulders relaxed."],
      execution: ["Gently lower your chin toward your chest against light resistance if available.","Return slowly to a neutral head position."],
      breathing: ["Breathe naturally and avoid holding your breath."],
      safetyTips: ["Use very light resistance and a small range of motion.","Avoid pulling your head down forcefully.","Stop if you experience pain, dizziness or tingling."]
    },

    "reverse-curl": {
      startingPosition: ["Stand upright holding a barbell or suitable resistance with an overhand grip, palms facing downward.","Keep your elbows close to your sides."],
      execution: ["Curl the weight toward your shoulders while keeping your palms facing downward.","Lower it slowly until your arms are extended."],
      breathing: ["Exhale as you curl and inhale as you lower the weight."],
      safetyTips: ["Keep your wrists straight and elbows close to your body.","Avoid swinging your torso or using excessive weight."]
    },

    "reverse-wrist-curl": {
      startingPosition: ["Sit with your forearm supported on your thigh or a bench, palm facing downward and wrist just beyond the edge."],
      execution: ["Lower your hand slightly, then raise the back of your hand toward your forearm.","Lower slowly and repeat."],
      breathing: ["Exhale as you raise your wrist and inhale as you lower it."],
      safetyTips: ["Use light resistance and keep your forearm still.","Avoid forcing the wrist or continuing through pain."]
    },

    "smith-machine-shrug": {
      startingPosition: ["Stand inside the Smith machine with the bar positioned in front of your thighs.","Hold it with an overhand grip and stand upright."],
      execution: ["Raise your shoulders toward your ears without bending your elbows.","Pause briefly, then lower the bar under control."],
      breathing: ["Exhale as you shrug and inhale as you lower the bar."],
      safetyTips: ["Set the bar at a suitable height and use the safety stops correctly.","Avoid rolling your shoulders or using excessive weight."]
    },

    "wrist-curl": {
      startingPosition: ["Sit with your forearm supported on your thigh or a bench, palm facing upward and wrist just beyond the edge."],
      execution: ["Allow your hand to lower slightly, then curl your wrist upward.","Pause briefly and return slowly to the starting position."],
      breathing: ["Exhale as you curl upward and inhale as you lower."],
      safetyTips: ["Use light resistance and keep your forearm stationary.","Avoid excessive wrist extension or training through pain."]
    },

    "wrist-roller": {
      startingPosition: ["Stand upright holding a wrist roller with both hands extended in front of you.","Attach a suitable light weight to the hanging cord."],
      execution: ["Rotate the roller with your wrists to wind the cord upward and raise the weight.","Reverse the wrist movement slowly to lower the weight."],
      breathing: ["Breathe steadily throughout the exercise."],
      safetyTips: ["Begin with a very light weight and keep the area beneath the hanging weight clear.","Avoid jerking the roller or allowing the weight to drop suddenly."]
    },

    "wall-handstand-hold": {
      startingPosition: ["Place your hands on the floor near a sturdy wall and carefully move into a wall-supported handstand using a controlled entry."],
      execution: ["Press firmly through your hands, keep your arms extended and engage your core.","Hold the inverted position with your feet supported against the wall."],
      breathing: ["Breathe steadily and avoid holding your breath while maintaining the position."],
      safetyTips: ["This is an advanced exercise.","Use a clear area and a stable wall, and have appropriate supervision if you are inexperienced.","Do not attempt it if you cannot safely support your bodyweight on your hands.","Exit carefully before fatigue causes your form to break."]
    }
  };

  return exercises;

})();
