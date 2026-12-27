
/* ========================================
   ASCEND - UPPER BODY INSTRUCTIONS
   Category: Upper Body
   Exercise-specific execution guides
======================================== */

window.ExerciseInstructions = window.ExerciseInstructions || {};

window.ExerciseInstructions.upperBody = (() => {

  const exercises = {

    "alternating-dumbbell-curl": {
      startingPosition: "Stand upright holding dumbbells at your sides, palms facing forward.",
      execution: ["Keep one elbow close to your torso.", "Curl one dumbbell toward your shoulder.", "Lower it slowly.", "Repeat with the opposite arm, alternating sides."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid swinging your torso.", "Keep elbows close to your body.", "Use controlled repetitions."]
    },

    "archer-push-up": {
      startingPosition: "Begin in a wide push-up position with hands spread farther apart than shoulder width.",
      execution: ["Shift your weight toward one hand.", "Bend that elbow while keeping the opposite arm relatively straight.", "Lower your chest toward the bent arm.", "Push back to the center and repeat on the other side."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Keep your body aligned.", "Avoid forcing shoulder or wrist range.", "Use a wider or elevated hand position if needed."]
    },

    "arnold-press": {
      startingPosition: "Sit or stand holding dumbbells in front of your shoulders, palms facing you.",
      execution: ["Brace your core.", "Press the dumbbells upward while rotating your palms forward.", "Extend your arms comfortably overhead.", "Reverse the rotation as you lower the dumbbells."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Avoid excessive lower-back arching.", "Use a comfortable shoulder range.", "Keep the movement controlled."]
    },

    "assisted-dip-machine": {
      startingPosition: "Position yourself on the assisted dip machine with knees or feet on the assistance platform. Grip the handles.",
      execution: ["Support your body with your arms.", "Bend your elbows to lower yourself under control.", "Keep your torso stable.", "Press through the handles to return to the top."],
      breathing: "Inhale while lowering; exhale while pressing up.",
      safetyTips: ["Select an appropriate assistance level.", "Avoid dropping too deeply.", "Keep shoulders stable."]
    },

    "assisted-pull-up": {
      startingPosition: "Grip the pull-up bar and position your knees or feet on the machine's assistance platform.",
      execution: ["Begin with arms extended and shoulders engaged.", "Pull your chest toward the bar.", "Bring your elbows down toward your sides.", "Lower yourself slowly to the starting position."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Use enough assistance to maintain control.", "Do not strain your shoulders."]
    },

    "backpack-biceps-curl": {
      startingPosition: "Stand upright holding a securely packed backpack by its handle or straps.",
      execution: ["Keep your elbow close to your torso.", "Curl the backpack toward your shoulder.", "Pause briefly.", "Lower it slowly and repeat."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Check that the backpack is securely closed.", "Avoid uneven or shifting loads.", "Do not use a damaged handle."]
    },

    "backpack-row": {
      startingPosition: "Hold a securely packed backpack. Hinge forward at your hips with a neutral spine.",
      execution: ["Let the backpack hang below your chest.", "Pull it toward your lower ribs.", "Squeeze your shoulder blades together.", "Lower it slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Keep your back neutral.", "Avoid jerking the backpack.", "Secure the contents before lifting."]
    },

    "band-bicep-curl": {
      startingPosition: "Stand on the resistance band with feet hip-width apart and hold one end in each hand.",
      execution: ["Keep your elbows close to your sides.", "Curl your hands toward your shoulders against the band's resistance.", "Pause briefly.", "Lower slowly, maintaining band tension."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Inspect the band for damage.", "Keep wrists neutral.", "Avoid leaning backward."]
    },

    "band-chest-press": {
      startingPosition: "Anchor a resistance band behind you at chest height. Hold an end in each hand and stand in a stable stance.",
      execution: ["Bring your hands beside your chest.", "Brace your core.", "Press both hands forward until your arms are extended.", "Return slowly without losing control of the band."],
      breathing: "Exhale while pressing; inhale while returning.",
      safetyTips: ["Check the anchor before starting.", "Keep shoulders down and controlled.", "Avoid locking your elbows forcefully."]
    },

    "band-external-rotation": {
      startingPosition: "Anchor a band at elbow height. Stand sideways to the anchor with your working elbow bent 90 degrees and held against your side.",
      execution: ["Keep your elbow tucked against your torso.", "Rotate your forearm outward against the band.", "Pause briefly.", "Return slowly to the starting position."],
      breathing: "Breathe steadily throughout.",
      safetyTips: ["Use light resistance.", "Do not rotate your torso.", "Keep your elbow stationary."]
    },

    "band-internal-rotation": {
      startingPosition: "Anchor a band at elbow height. Stand sideways to the anchor with your working arm positioned away from it and elbow bent 90 degrees.",
      execution: ["Keep your elbow tucked against your side.", "Rotate your forearm inward toward your abdomen.", "Pause briefly.", "Return slowly against the band's pull."],
      breathing: "Breathe steadily throughout.",
      safetyTips: ["Use light resistance.", "Keep your shoulder relaxed.", "Avoid twisting your torso."]
    },

    "band-lat-pulldown": {
      startingPosition: "Anchor a resistance band overhead. Kneel or sit facing the anchor and hold both ends overhead.",
      execution: ["Begin with arms extended.", "Pull your elbows downward toward your sides.", "Bring your hands toward your upper chest.", "Return slowly overhead."],
      breathing: "Exhale while pulling down; inhale while extending.",
      safetyTips: ["Keep your torso stable.", "Avoid leaning excessively backward.", "Use a secure overhead anchor."]
    },

    "band-lateral-raise": {
      startingPosition: "Stand on the middle of a resistance band and hold an end in each hand at your sides.",
      execution: ["Keep a slight bend in your elbows.", "Raise your arms outward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid shrugging your shoulders.", "Use manageable resistance.", "Do not swing your arms."]
    },

    "band-overhead-press": {
      startingPosition: "Stand on the resistance band and hold its ends at shoulder height.",
      execution: ["Brace your abdomen.", "Press both hands overhead.", "Extend your arms comfortably.", "Lower slowly to shoulder height."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Keep your ribs down.", "Avoid arching your lower back.", "Use a comfortable shoulder range."]
    },

    "band-pull-apart": {
      startingPosition: "Stand upright holding a resistance band in front of your chest with arms extended.",
      execution: ["Keep a slight bend in your elbows.", "Pull your hands apart by moving your arms outward.", "Squeeze your shoulder blades together.", "Return slowly."],
      breathing: "Exhale while pulling apart; inhale while returning.",
      safetyTips: ["Keep shoulders away from your ears.", "Avoid excessive wrist bending.", "Use controlled band tension."]
    },

    "band-row": {
      startingPosition: "Secure a resistance band at approximately waist height. Sit or stand facing the anchor and hold both ends.",
      execution: ["Extend your arms toward the anchor.", "Pull your elbows backward beside your torso.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: "Exhale while rowing; inhale while extending.",
      safetyTips: ["Keep your torso stable.", "Avoid shrugging.", "Check the anchor and band condition."]
    },

    "band-tricep-pushdown": {
      startingPosition: "Anchor a resistance band overhead. Hold it with both hands and keep your elbows tucked beside your torso.",
      execution: ["Start with elbows bent.", "Push your hands downward until your arms are extended.", "Pause while contracting your triceps.", "Return slowly."],
      breathing: "Exhale while pushing down; inhale while returning.",
      safetyTips: ["Keep elbows stationary.", "Avoid leaning your body weight into the movement.", "Use secure anchoring."]
    },

    "barbell-curl": {
      startingPosition: "Stand upright holding a barbell with an underhand grip, hands approximately shoulder-width apart.",
      execution: ["Keep your elbows close to your sides.", "Curl the bar toward your shoulders.", "Pause briefly.", "Lower the bar under control."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid swinging your hips.", "Keep wrists comfortable.", "Use a manageable load."]
    },

    "barbell-floor-press": {
      startingPosition: "Lie on the floor beneath a securely positioned barbell. Grip it slightly wider than shoulder width with feet planted.",
      execution: ["Lower the bar toward your lower chest.", "Allow your upper arms to touch the floor gently.", "Press the bar upward until your arms extend.", "Repeat with control."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use a rack with appropriate safety supports or a qualified spotter.", "Avoid bouncing your elbows off the floor.", "Keep wrists stacked over forearms."]
    },

    "barbell-pullover": {
      startingPosition: "Lie on a bench holding a barbell above your chest with a secure grip and slightly bent elbows.",
      execution: ["Brace your core.", "Move the bar backward in an arc behind your head.", "Lower only as far as your shoulders comfortably allow.", "Bring the bar back above your chest."],
      breathing: "Inhale while lowering; exhale while returning.",
      safetyTips: ["Use a light load initially.", "Keep elbows slightly bent.", "Avoid excessive lower-back arching."]
    },

    "bench-dip": {
      startingPosition: "Sit at the edge of a stable bench with hands beside your hips and fingers facing forward. Move your hips just off the edge.",
      execution: ["Support your weight through your hands.", "Bend your elbows to lower your body.", "Stop before your shoulders become uncomfortable.", "Press through your palms to rise."],
      breathing: "Inhale while lowering; exhale while pressing up.",
      safetyTips: ["Use a stable bench.", "Avoid excessive shoulder extension.", "Keep the movement shallow if necessary."]
    },

    "bench-press": {
      startingPosition: "Lie on a flat bench with feet planted. Grip the bar slightly wider than shoulder width and position it above your chest.",
      execution: ["Unrack the bar with control.", "Lower it toward your mid-to-lower chest.", "Keep your elbows at a comfortable angle.", "Press upward until your arms extend."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use a spotter or safety arms.", "Keep your feet grounded.", "Avoid bouncing the bar off your chest."]
    },

    "bent-over-row": {
      startingPosition: "Hold a barbell with an overhand grip. Hinge at your hips, bend your knees slightly and keep your back neutral.",
      execution: ["Allow the bar to hang below your shoulders.", "Pull it toward your lower ribs or abdomen.", "Squeeze your shoulder blades together.", "Lower the bar slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Maintain your hip hinge.", "Avoid rounding your back.", "Do not jerk the bar upward."]
    },

    "biceps-curl": {
      startingPosition: "Stand upright with arms at your sides and palms facing forward.",
      execution: ["Bend your elbows to bring your hands toward your shoulders.", "Keep your upper arms relatively still.", "Pause briefly.", "Lower your hands slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid body swinging.", "Keep wrists aligned.", "Use controlled repetitions."]
    },

    "cable-crossover": {
      startingPosition: "Stand between two cable stations with handles set above shoulder height. Hold one handle in each hand.",
      execution: ["Step forward into a stable staggered stance.", "Bring your hands forward and downward in a wide arc.", "Allow your hands to meet or cross slightly in front of your torso.", "Return slowly until your chest is stretched comfortably."],
      breathing: "Exhale while bringing the handles together; inhale while opening.",
      safetyTips: ["Keep elbows slightly bent.", "Avoid excessive shoulder stretching.", "Use symmetrical, controlled movement."]
    },

    "cable-curl": {
      startingPosition: "Stand facing a low cable pulley holding a straight or suitable curl attachment with an underhand grip.",
      execution: ["Keep elbows close to your sides.", "Curl the attachment toward your shoulders.", "Pause briefly.", "Lower slowly until your arms are extended comfortably."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid leaning backward.", "Keep wrists neutral.", "Maintain constant control of the cable."]
    },

    "cable-external-rotation": {
      startingPosition: "Set a cable at elbow height. Stand sideways with the working arm farther from the machine and elbow bent 90 degrees.",
      execution: ["Keep your elbow tucked against your side.", "Rotate your forearm outward against the cable.", "Pause briefly.", "Return slowly."],
      breathing: "Breathe steadily throughout.",
      safetyTips: ["Use very light resistance.", "Keep your torso still.", "Avoid forcing shoulder rotation."]
    },

    "cable-fly-high-to-low": {
      startingPosition: "Set both cable pulleys above shoulder height. Stand between them holding the handles.",
      execution: ["Step forward into a stable stance.", "Keep a slight bend in your elbows.", "Sweep both arms downward and inward toward your lower chest or abdomen.", "Return slowly to the starting position."],
      breathing: "Exhale while bringing the handles down and together; inhale while opening.",
      safetyTips: ["Avoid locking your elbows.", "Keep your shoulders controlled.", "Do not use excessive weight."]
    },

    "cable-fly-low-to-high": {
      startingPosition: "Set both cable pulleys near floor level. Stand between them holding the handles.",
      execution: ["Step forward into a stable stance.", "Keep a slight bend in your elbows.", "Sweep your arms upward and inward toward upper chest height.", "Return slowly to the starting position."],
      breathing: "Exhale while raising the handles; inhale while lowering.",
      safetyTips: ["Avoid shrugging your shoulders.", "Keep your ribs controlled.", "Use a comfortable range of motion."]
    },

    "cable-front-raise": {
      startingPosition: "Stand facing away from a low cable pulley holding the handle in one or both hands.",
      execution: ["Begin with your hand near your thigh.", "Raise your arm forward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid leaning backward.", "Do not raise beyond a comfortable range.", "Use light, controlled resistance."]
    },

    "cable-internal-rotation": {
      startingPosition: "Set a cable at elbow height. Stand sideways with the working arm nearest the machine and elbow bent 90 degrees.",
      execution: ["Keep your elbow against your side.", "Rotate your forearm inward across your abdomen.", "Pause briefly.", "Return slowly against the cable's pull."],
      breathing: "Breathe steadily throughout.",
      safetyTips: ["Use light resistance.", "Keep your shoulder relaxed.", "Avoid rotating your torso."]
    },

    "cable-lateral-raise": {
      startingPosition: "Stand sideways to a low cable pulley and hold its handle with the outside hand.",
      execution: ["Begin with your hand near your thigh.", "Raise your arm outward to approximately shoulder height.", "Pause briefly.", "Lower slowly across your body."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid shrugging.", "Keep a slight elbow bend.", "Use light resistance."]
    },

    "cable-overhead-triceps-extension": {
      startingPosition: "Face away from a low cable pulley with the attachment held behind your head. Keep elbows bent and pointing forward.",
      execution: ["Brace your core.", "Extend your elbows to move your hands overhead and forward.", "Pause with arms extended.", "Bend your elbows slowly to return."],
      breathing: "Exhale while extending; inhale while bending.",
      safetyTips: ["Keep upper arms relatively stationary.", "Avoid arching your back.", "Use a comfortable shoulder position."]
    },

    "cable-shrug": {
      startingPosition: "Stand facing a low cable pulley holding the attachment with arms extended in front of your thighs.",
      execution: ["Keep your arms straight but relaxed.", "Raise your shoulders toward your ears.", "Pause briefly.", "Lower your shoulders slowly."],
      breathing: "Exhale while shrugging; inhale while lowering.",
      safetyTips: ["Avoid rolling your shoulders.", "Keep your neck neutral.", "Do not use momentum."]
    },

    "cable-triceps-kickback": {
      startingPosition: "Stand facing a low cable pulley, hinge forward slightly and hold the handle with one hand. Keep your elbow bent beside your torso.",
      execution: ["Keep your upper arm stationary.", "Extend your forearm backward until your arm is straight.", "Contract your triceps briefly.", "Bend your elbow slowly."],
      breathing: "Exhale while extending; inhale while returning.",
      safetyTips: ["Keep your back neutral.", "Avoid swinging your upper arm.", "Use manageable resistance."]
    },

    "cable-upright-row": {
      startingPosition: "Stand facing a low cable pulley holding a straight bar or suitable attachment with hands close together.",
      execution: ["Begin with arms extended in front of your thighs.", "Pull the attachment upward along your torso.", "Allow your elbows to move outward.", "Stop at a comfortable height and lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Avoid forcing a high elbow position.", "Use a comfortable grip width.", "Stop if you feel shoulder impingement or pain."]
    },

    "cable-y-raise": {
      startingPosition: "Stand facing a cable station with pulleys set low. Hold the opposite cable handles so the cables cross in front of you.",
      execution: ["Begin with hands in front of your thighs.", "Raise both arms diagonally outward to form a Y shape.", "Stop at a comfortable overhead angle.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Keep shoulders away from your ears.", "Use light resistance.", "Avoid arching your back."]
    },

    "chest-press-machine": {
      startingPosition: "Adjust the seat so the handles align with your mid-chest. Sit with your back supported and feet planted.",
      execution: ["Grip the handles.", "Press forward until your arms extend comfortably.", "Pause briefly.", "Return slowly until your elbows move slightly behind your torso without discomfort."],
      breathing: "Exhale while pressing; inhale while returning.",
      safetyTips: ["Adjust the machine before starting.", "Keep your back against the pad.", "Avoid locking your elbows forcefully."]
    },

    "chest-supported-dumbbell-row": {
      startingPosition: "Lie chest-down on an inclined bench holding a dumbbell in each hand with arms hanging.",
      execution: ["Pull both dumbbells toward your lower ribs.", "Keep elbows moving beside your torso.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Keep your chest supported.", "Avoid shrugging.", "Use a controlled load."]
    },

    "chest-supported-t-bar-row": {
      startingPosition: "Position your chest against the machine's support pad and grip the T-bar handles.",
      execution: ["Allow your arms to extend comfortably.", "Pull the handles toward your torso.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Keep your chest against the pad.", "Avoid jerking the weight.", "Use a comfortable grip."]
    },

    "chin-up": {
      startingPosition: "Hang from a secure bar using an underhand grip, hands approximately shoulder-width apart.",
      execution: ["Engage your shoulders and abdomen.", "Pull your body upward by driving your elbows down.", "Bring your chin above the bar without craning your neck.", "Lower slowly to a controlled hang."],
      breathing: "Exhale while pulling up; inhale while lowering.",
      safetyTips: ["Avoid excessive swinging.", "Use assistance if needed.", "Do not drop suddenly from the bar."]
    },

    "clap-push-up": {
      startingPosition: "Begin in a strong push-up position with hands slightly wider than shoulder width.",
      execution: ["Lower your chest toward the floor.", "Push explosively through both hands.", "Lift your hands from the floor and clap if able.", "Land with elbows slightly bent and immediately regain control."],
      breathing: "Inhale while lowering; exhale during the explosive push.",
      safetyTips: ["Master standard push-ups first.", "Use a non-slip surface.", "Land softly and stop when control decreases."]
    },

    "close-grip-bench-press": {
      startingPosition: "Lie on a flat bench and grip the bar slightly narrower than shoulder width, keeping wrists aligned.",
      execution: ["Unrack the bar with control.", "Lower it toward your lower chest.", "Keep elbows relatively close to your torso.", "Press upward until your arms extend."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Avoid an excessively narrow grip.", "Use a spotter or safety supports.", "Keep wrists stacked over elbows."]
    },

    "close-grip-lat-pulldown": {
      startingPosition: "Sit at the lat pulldown station and grip a close-grip attachment with palms facing each other or upward as appropriate.",
      execution: ["Keep your torso upright.", "Pull the attachment toward your upper chest.", "Drive your elbows down and back.", "Return slowly until your arms extend."],
      breathing: "Exhale while pulling; inhale while returning.",
      safetyTips: ["Avoid pulling behind your neck.", "Do not swing your torso.", "Keep shoulders controlled."]
    },

    "concentration-curl": {
      startingPosition: "Sit on a bench with legs apart. Hold a dumbbell and brace your working upper arm against the inside of your thigh.",
      execution: ["Begin with your arm extended comfortably.", "Curl the dumbbell toward your shoulder.", "Squeeze your biceps briefly.", "Lower slowly without moving your upper arm."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep your elbow supported.", "Avoid swinging the dumbbell.", "Use a manageable weight."]
    },

    "cross-body-hammer-curl": {
      startingPosition: "Stand upright holding dumbbells at your sides with palms facing inward.",
      execution: ["Keep one elbow close to your body.", "Curl the dumbbell diagonally toward the opposite shoulder.", "Lower slowly.", "Repeat with the other arm."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep wrists neutral.", "Avoid twisting your torso.", "Use controlled movement."]
    },

    "decline-bench-press": {
      startingPosition: "Secure your legs under the decline bench supports. Lie back and grip the bar slightly wider than shoulder width.",
      execution: ["Unrack the bar carefully.", "Lower it toward your lower chest.", "Keep your feet and upper back stable.", "Press the bar upward until your arms extend."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use a spotter or safety supports.", "Secure your legs before lifting.", "Avoid bouncing the bar."]
    },

    "decline-push-up": {
      startingPosition: "Place your feet on a stable elevated surface and hands on the floor slightly wider than shoulder width.",
      execution: ["Brace your core and align your body.", "Bend your elbows to lower your chest.", "Keep your hips aligned.", "Push back to the starting position."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Use a stable foot support.", "Avoid sagging your hips.", "Choose an elevation you can control."]
    },

    "deficit-push-up": {
      startingPosition: "Place your hands on two stable raised supports, allowing your chest to move below hand level.",
      execution: ["Begin in a straight-arm plank.", "Lower your chest between the supports.", "Descend only as far as your shoulders comfortably allow.", "Press back to the starting position."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use secure, non-slip supports.", "Avoid excessive shoulder depth.", "Keep your body aligned."]
    },

    "diamond-push-up": {
      startingPosition: "Begin in a push-up position with hands close together beneath your chest, thumbs and index fingers forming a diamond shape.",
      execution: ["Brace your core.", "Lower your chest toward your hands while keeping elbows controlled.", "Stop at a comfortable depth.", "Push through your palms to rise."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Modify with knees down if needed.", "Avoid wrist discomfort.", "Keep elbows from flaring excessively."]
    },

    "dips": {
      startingPosition: "Grip parallel dip bars and support your body with arms extended and shoulders stable.",
      execution: ["Bend your elbows to lower your body.", "Lean slightly forward if targeting the chest.", "Stop at a comfortable shoulder depth.", "Press through your hands to return to the top."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Avoid dropping too deeply.", "Use assistance if needed.", "Keep shoulders controlled."]
    },

    "doorway-row": {
      startingPosition: "Stand facing a sturdy doorway or secure support. Grip both sides at a suitable height and lean backward with feet planted.",
      execution: ["Keep your body aligned.", "Pull your chest toward the support by bending your elbows.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: "Exhale while pulling; inhale while extending.",
      safetyTips: ["Only use a structurally secure support.", "Avoid slippery floors.", "Keep your body rigid."]
    },

    "dumbbell-chest-press": {
      startingPosition: "Lie on a flat bench holding dumbbells above your chest with palms facing forward or slightly inward.",
      execution: ["Lower the dumbbells toward the sides of your chest.", "Keep wrists stacked over elbows.", "Press both dumbbells upward.", "Finish with arms extended without forcefully locking elbows."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Keep feet planted.", "Avoid lowering beyond comfortable shoulder range.", "Use a spotter when handling heavy dumbbells."]
    },

    "dumbbell-decline-press": {
      startingPosition: "Secure yourself on a decline bench holding dumbbells above your lower chest.",
      execution: ["Lower both dumbbells toward the sides of your lower chest.", "Keep elbows at a comfortable angle.", "Press upward until arms extend.", "Maintain control throughout."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Secure your legs.", "Use manageable weights.", "Avoid excessive shoulder extension."]
    },

    "dumbbell-floor-press": {
      startingPosition: "Lie on the floor with knees bent and feet planted. Hold dumbbells above your chest.",
      execution: ["Lower the dumbbells until your upper arms gently touch the floor.", "Pause briefly.", "Press both dumbbells upward.", "Keep wrists aligned throughout."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Do not bounce your arms off the floor.", "Keep your wrists stable.", "Use a controlled range."]
    },

    "dumbbell-fly": {
      startingPosition: "Lie on a flat bench holding dumbbells above your chest with palms facing each other and elbows slightly bent.",
      execution: ["Open your arms outward in a wide arc.", "Lower until you feel a comfortable chest stretch.", "Bring the dumbbells back together above your chest.", "Maintain the same slight elbow bend."],
      breathing: "Inhale while opening; exhale while bringing the weights together.",
      safetyTips: ["Use lighter weights than your press.", "Avoid excessive shoulder depth.", "Do not turn the movement into a press."]
    },

    "dumbbell-kickback": {
      startingPosition: "Hold a dumbbell in each hand, hinge forward at your hips and bend your elbows beside your torso.",
      execution: ["Keep your upper arms stationary.", "Extend your forearms backward.", "Squeeze your triceps when your arms are straight.", "Bend your elbows slowly to return."],
      breathing: "Exhale while extending; inhale while returning.",
      safetyTips: ["Keep your spine neutral.", "Avoid swinging your arms.", "Use light, controlled weights."]
    },

    "dumbbell-preacher-curl": {
      startingPosition: "Sit at a preacher bench with your upper arms supported on the pad. Hold dumbbells with an underhand grip.",
      execution: ["Begin with arms extended comfortably.", "Curl the dumbbells toward your shoulders.", "Pause briefly.", "Lower slowly without locking your elbows forcefully."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep upper arms on the pad.", "Avoid bouncing at the bottom.", "Use manageable weights."]
    },

    "dumbbell-pullover": {
      startingPosition: "Lie across or along a bench holding one dumbbell securely with both hands above your chest.",
      execution: ["Keep a slight bend in your elbows.", "Lower the dumbbell in an arc behind your head.", "Stop at a comfortable shoulder range.", "Bring it back above your chest."],
      breathing: "Inhale while lowering; exhale while returning.",
      safetyTips: ["Hold the dumbbell securely.", "Use a light load initially.", "Avoid arching your lower back."]
    },

    "dumbbell-shoulder-press": {
      startingPosition: "Sit or stand holding dumbbells at shoulder height with palms facing forward or inward.",
      execution: ["Brace your abdomen.", "Press both dumbbells overhead.", "Extend your arms comfortably.", "Lower slowly to shoulder height."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Avoid excessive back arching.", "Keep wrists aligned.", "Do not force painful shoulder positions."]
    },

    "dumbbell-skull-crusher": {
      startingPosition: "Lie on a bench holding dumbbells above your chest with palms facing each other and elbows extended.",
      execution: ["Bend your elbows to lower the dumbbells beside or slightly behind your head.", "Keep upper arms relatively still.", "Extend your elbows to raise the dumbbells.", "Repeat under control."],
      breathing: "Inhale while lowering; exhale while extending.",
      safetyTips: ["Use a manageable weight.", "Keep dumbbells securely gripped.", "Avoid excessive elbow flare."]
    },

    "dumbbell-squeeze-press": {
      startingPosition: "Lie on a flat bench holding dumbbells together above your chest with palms facing each other.",
      execution: ["Press the dumbbells together throughout the movement.", "Lower them toward your chest while maintaining inward pressure.", "Press them back upward.", "Keep the weights touching or close together."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use controlled weights.", "Keep wrists aligned.", "Avoid bouncing the dumbbells."]
    },

    "ez-bar-curl": {
      startingPosition: "Stand upright holding an EZ-bar with a comfortable underhand grip on its angled sections.",
      execution: ["Keep elbows close to your torso.", "Curl the bar toward your shoulders.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Keep wrists comfortable.", "Do not use excessive weight."]
    },

    "face-pulls": {
      startingPosition: "Set a rope attachment at upper-chest or face height. Hold the rope with both hands and step backward.",
      execution: ["Begin with arms extended.", "Pull the rope toward your face.", "Separate your hands as the rope approaches.", "Finish with elbows pointing outward and shoulder blades drawn together.", "Return slowly."],
      breathing: "Exhale while pulling; inhale while extending.",
      safetyTips: ["Avoid shrugging.", "Keep your torso still.", "Use moderate resistance and controlled movement."]
    },

    "feet-elevated-inverted-row": {
      startingPosition: "Position yourself beneath a secure horizontal bar with heels elevated on a stable bench. Grip the bar overhand.",
      execution: ["Keep your body straight.", "Pull your chest toward the bar.", "Squeeze your shoulder blades together.", "Lower slowly until your arms extend."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Verify the bar and bench are secure.", "Avoid dropping your hips.", "Bend your knees or lower your feet to reduce difficulty."]
    },

    "front-raises": {
      startingPosition: "Stand holding dumbbells in front of your thighs with palms facing your body.",
      execution: ["Keep a slight bend in your elbows.", "Raise both arms forward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Keep shoulders away from your ears.", "Use light weights."]
    },

    "hammer-curls": {
      startingPosition: "Stand holding dumbbells at your sides with palms facing inward.",
      execution: ["Keep elbows close to your torso.", "Curl the dumbbells toward your shoulders without rotating your wrists.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Maintain a neutral wrist.", "Avoid swinging.", "Keep upper arms steady."]
    },

    "handstand-push-up": {
      startingPosition: "Assume a stable handstand against a suitable wall or with qualified spotting. Place hands approximately shoulder-width apart.",
      execution: ["Brace your core and keep your body controlled.", "Bend your elbows to lower your head toward a padded surface.", "Stop at a comfortable depth.", "Press through your hands to return to the handstand."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Only attempt with adequate handstand strength and balance.", "Use appropriate padding and a safe setup.", "Avoid uncontrolled head contact.", "Do not attempt if you have shoulder, wrist or neck pain."]
    },

    "hindu-push-up": {
      startingPosition: "Begin in a downward-dog-like position with hands on the floor, hips raised and feet slightly wider than hip-width.",
      execution: ["Bend your elbows and sweep your chest forward and downward.", "Move through a smooth low position with your chest lifted.", "Extend your arms as you finish in an upward-facing position.", "Reverse the movement to return to the starting position."],
      breathing: "Inhale as you sweep forward; exhale as you return.",
      safetyTips: ["Move smoothly without forcing spinal extension.", "Keep shoulders comfortable.", "Modify the range if your wrists or back become uncomfortable."]
    },

    "incline-bench-press": {
      startingPosition: "Lie on an incline bench with feet planted. Grip the bar slightly wider than shoulder width above your upper chest.",
      execution: ["Unrack the bar carefully.", "Lower it toward your upper chest.", "Keep your elbows at a comfortable angle.", "Press upward until your arms extend."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Use a spotter or safety supports.", "Avoid excessive bench incline if shoulders become uncomfortable.", "Keep your feet stable."]
    },

    "incline-dumbbell-curl": {
      startingPosition: "Sit on an incline bench with your back supported and dumbbells hanging beside you, palms facing forward.",
      execution: ["Keep your upper arms slightly behind your torso.", "Curl the dumbbells toward your shoulders.", "Pause briefly.", "Lower slowly to a comfortable stretch."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid forcing the bottom stretch.", "Keep shoulders supported.", "Use manageable weights."]
    },

    "incline-dumbbell-fly": {
      startingPosition: "Lie on an incline bench holding dumbbells above your upper chest with elbows slightly bent.",
      execution: ["Open your arms outward in a wide arc.", "Lower until your chest feels a comfortable stretch.", "Bring the dumbbells together above your upper chest.", "Maintain a consistent elbow bend."],
      breathing: "Inhale while opening; exhale while closing.",
      safetyTips: ["Use light weights.", "Avoid excessive shoulder depth.", "Keep your shoulders stable against the bench."]
    },

    "incline-dumbbell-press": {
      startingPosition: "Lie on an incline bench holding dumbbells above your upper chest with palms facing forward.",
      execution: ["Lower the dumbbells toward the sides of your upper chest.", "Keep wrists stacked above elbows.", "Press upward until your arms extend.", "Maintain control throughout."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Keep feet planted.", "Avoid excessive lower-back arching.", "Use a comfortable shoulder range."]
    },

    "incline-push-up": {
      startingPosition: "Place your hands on a stable elevated surface with arms extended and body aligned.",
      execution: ["Brace your abdomen.", "Bend your elbows to lower your chest toward the surface.", "Keep your hips aligned with your shoulders.", "Push through your hands to return."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Use a secure elevated surface.", "Avoid sagging hips.", "Adjust the height to your ability."]
    },

    "inverted-row": {
      startingPosition: "Lie beneath a secure horizontal bar and grip it with hands slightly wider than shoulder width. Keep your body straight and heels on the floor.",
      execution: ["Start with arms extended.", "Pull your chest toward the bar.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Check the bar's stability.", "Keep hips from sagging.", "Bend your knees to make the movement easier."]
    },

    "kettlebell-press": {
      startingPosition: "Hold a kettlebell in the rack position beside one shoulder, wrist neutral and elbow close to your body.",
      execution: ["Brace your core.", "Press the kettlebell overhead.", "Finish with your arm extended and shoulder stable.", "Lower slowly back to the rack position."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Keep the kettlebell resting securely against your forearm.", "Avoid leaning sideways.", "Do not force an uncomfortable overhead position."]
    },

    "kettlebell-row": {
      startingPosition: "Hold a kettlebell in one hand while hinging forward with a neutral spine. Support yourself with the opposite hand if needed.",
      execution: ["Allow the kettlebell to hang beneath your shoulder.", "Pull it toward your hip or lower ribs.", "Squeeze your shoulder blade toward your spine.", "Lower slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Keep your back neutral.", "Avoid rotating your torso.", "Use a stable stance."]
    },

    "knee-push-up": {
      startingPosition: "Place your hands slightly wider than shoulder width and rest your knees on the floor. Keep a straight line from head to knees.",
      execution: ["Brace your abdomen.", "Bend your elbows to lower your chest.", "Keep your hips aligned with your torso.", "Push through your palms to rise."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Use a padded surface for your knees.", "Avoid bending at the hips.", "Keep wrists comfortable."]
    },

    "landmine-press": {
      startingPosition: "Secure one end of a barbell in a landmine attachment. Hold the free end near one shoulder with both hands or one hand as appropriate.",
      execution: ["Stand in a stable staggered stance.", "Brace your core.", "Press the bar diagonally upward and forward.", "Lower it slowly back toward your shoulder."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Ensure the bar is securely anchored.", "Avoid twisting your torso.", "Use a comfortable shoulder range."]
    },

    "lat-pulldown": {
      startingPosition: "Sit at the pulldown station with thighs secured beneath the pads. Grip the bar wider than shoulder width.",
      execution: ["Begin with arms extended.", "Pull the bar toward your upper chest.", "Drive your elbows downward.", "Return slowly until your arms extend."],
      breathing: "Exhale while pulling; inhale while returning.",
      safetyTips: ["Pull in front of your head, not behind your neck.", "Avoid excessive backward leaning.", "Keep the movement controlled."]
    },

    "lateral-raises": {
      startingPosition: "Stand holding dumbbells at your sides with palms facing inward and elbows slightly bent.",
      execution: ["Raise both arms outward.", "Stop around shoulder height.", "Pause briefly.", "Lower slowly to your sides."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid shrugging.", "Do not swing the dumbbells.", "Use light weights and controlled motion."]
    },

    "machine-high-row": {
      startingPosition: "Adjust the seat and chest support so the handles are within comfortable reach. Grip the handles.",
      execution: ["Begin with arms extended.", "Pull the handles down and back toward your upper torso.", "Squeeze your shoulder blades together.", "Return slowly."],
      breathing: "Exhale while pulling; inhale while returning.",
      safetyTips: ["Keep your chest supported.", "Avoid shrugging.", "Adjust the machine to your body."]
    },

    "machine-lateral-raise": {
      startingPosition: "Adjust the seat so the machine's arm pads align with your upper arms. Sit upright with feet planted.",
      execution: ["Place your arms against the pads.", "Raise your elbows outward against resistance.", "Stop around shoulder height or within a comfortable range.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid shrugging.", "Do not use momentum.", "Adjust the machine to avoid joint discomfort."]
    },

    "machine-preacher-curl": {
      startingPosition: "Adjust the seat so your upper arms rest securely on the preacher pad. Grip the handles or bar.",
      execution: ["Begin with elbows slightly bent.", "Curl the handles upward.", "Pause briefly.", "Lower slowly without forcefully locking your elbows."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep upper arms on the pad.", "Avoid bouncing at the bottom.", "Use a controlled load."]
    },

    "machine-pullover": {
      startingPosition: "Adjust the machine so its pivot and pads align comfortably with your shoulders and upper arms. Sit with your back supported.",
      execution: ["Position your arms against the machine pads or handles.", "Pull the lever downward in an arc toward your torso.", "Pause when your arms reach a comfortable lower position.", "Return slowly overhead."],
      breathing: "Exhale while pulling down; inhale while returning.",
      safetyTips: ["Follow the machine's intended setup.", "Avoid excessive shoulder stretch.", "Keep your back supported."]
    },

    "machine-row": {
      startingPosition: "Sit at the rowing machine with chest supported if available. Grip the handles and extend your arms comfortably.",
      execution: ["Pull the handles toward your torso.", "Drive your elbows backward.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: "Exhale while rowing; inhale while extending.",
      safetyTips: ["Keep your torso stable.", "Avoid rounding your back.", "Adjust the seat and range to your body."]
    },

    "machine-triceps-extension": {
      startingPosition: "Adjust the machine so your elbows align with its pivot. Position your upper arms securely against the pads or handles.",
      execution: ["Begin with elbows bent.", "Extend your elbows against the resistance.", "Pause briefly.", "Return slowly to the starting position."],
      breathing: "Exhale while extending; inhale while returning.",
      safetyTips: ["Keep upper arms stable.", "Avoid locking elbows forcefully.", "Use an appropriate machine setting."]
    },

    "meadows-row": {
      startingPosition: "Secure one end of a barbell in a landmine attachment. Stand beside it in a staggered stance and hinge forward, gripping the free end.",
      execution: ["Allow the bar to hang below your shoulder.", "Pull the bar toward your hip.", "Drive your elbow backward.", "Lower the bar slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Maintain a neutral spine.", "Keep your stance stable.", "Avoid twisting your torso excessively."]
    },

    "negative-pull-up": {
      startingPosition: "Use a stable step or platform to position your chin above a secure pull-up bar. Grip the bar firmly.",
      execution: ["Begin with your chin above the bar.", "Remove your support and engage your shoulders.", "Lower yourself as slowly as possible.", "Finish in a controlled hang and use the platform to reset."],
      breathing: "Breathe steadily during the descent.",
      safetyTips: ["Use a secure platform.", "Avoid dropping suddenly.", "Stop if shoulder or elbow pain occurs."]
    },

    "neutral-grip-pull-up": {
      startingPosition: "Grip parallel pull-up handles with palms facing each other and arms extended.",
      execution: ["Engage your shoulders.", "Pull your body upward by driving elbows downward.", "Bring your chin to or above handle height.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Use assistance if necessary.", "Keep wrists in a neutral position."]
    },

    "overhead-press": {
      startingPosition: "Stand with feet hip-width apart holding a barbell at shoulder height with a comfortable grip.",
      execution: ["Brace your abdomen and squeeze your glutes.", "Press the bar upward.", "Move your head slightly back as the bar passes, then bring it beneath the bar.", "Finish with arms extended overhead.", "Lower carefully to shoulder height."],
      breathing: "Inhale and brace before pressing; exhale during the press.",
      safetyTips: ["Avoid excessive lower-back arching.", "Keep the bar moving close to your face.", "Use a comfortable overhead range."]
    },

    "overhead-triceps-extension": {
      startingPosition: "Stand or sit holding a dumbbell with both hands overhead, elbows bent and pointing forward.",
      execution: ["Keep your upper arms relatively stationary.", "Extend your elbows to raise the dumbbell.", "Pause with arms extended.", "Bend your elbows slowly to lower the weight behind your head."],
      breathing: "Exhale while extending; inhale while lowering.",
      safetyTips: ["Keep your abdomen engaged.", "Avoid flaring your ribs.", "Use a manageable weight."]
    },

    "pec-deck": {
      startingPosition: "Adjust the seat so the machine handles or forearm pads align with your chest. Sit with your back supported.",
      execution: ["Begin with arms open and elbows slightly bent.", "Bring your arms together in front of your chest.", "Squeeze your chest briefly.", "Return slowly to the starting position."],
      breathing: "Exhale while bringing the arms together; inhale while opening.",
      safetyTips: ["Avoid excessive shoulder stretch.", "Keep your back against the pad.", "Use a controlled range."]
    },

    "pendlay-row": {
      startingPosition: "Stand with feet approximately hip-width apart. Hinge until your torso is nearly parallel to the floor and grip the barbell.",
      execution: ["Begin with the bar resting on the floor.", "Brace your core and pull the bar explosively toward your lower chest.", "Keep your torso stable.", "Lower the bar fully back to the floor before the next repetition."],
      breathing: "Brace before each pull; exhale during the row.",
      safetyTips: ["Maintain a neutral spine.", "Reset your position between repetitions.", "Do not use a load that forces your back to round."]
    },

    "pike-push-up": {
      startingPosition: "Begin with hands on the floor and hips raised high, forming an inverted V shape.",
      execution: ["Keep your legs comfortably bent or straight.", "Bend your elbows to lower the top of your head toward the floor between your hands.", "Keep your hips elevated.", "Press through your hands to return."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Keep your neck neutral.", "Avoid uncontrolled head contact.", "Elevate your hands to modify the difficulty."]
    },

    "plate-front-raise": {
      startingPosition: "Stand upright holding a weight plate securely with both hands in front of your thighs.",
      execution: ["Keep your elbows slightly bent.", "Raise the plate forward to approximately shoulder height.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Grip the plate securely.", "Avoid swinging.", "Use a manageable plate weight."]
    },

    "plate-loaded-incline-chest-press": {
      startingPosition: "Adjust the seat so the handles align with your upper chest. Sit with your back supported and feet planted.",
      execution: ["Grip the handles.", "Press forward and upward until your arms extend comfortably.", "Pause briefly.", "Return slowly until your elbows move back comfortably."],
      breathing: "Exhale while pressing; inhale while returning.",
      safetyTips: ["Check that weight plates are secured.", "Adjust the seat correctly.", "Avoid excessive shoulder extension."]
    },

    "preacher-curl": {
      startingPosition: "Sit at a preacher bench with upper arms supported on the pad. Grip the bar or handles with an underhand grip.",
      execution: ["Begin with arms extended comfortably.", "Curl the weight toward your shoulders.", "Pause briefly.", "Lower slowly without bouncing."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep upper arms on the pad.", "Avoid forcefully locking elbows.", "Use a controlled load."]
    },

    "prone-t-raise": {
      startingPosition: "Lie face down on a bench or mat with arms extended out to the sides, forming a T shape. Use light weights if appropriate.",
      execution: ["Keep your thumbs facing upward if comfortable.", "Raise both arms outward.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Use very light resistance.", "Avoid lifting your chest excessively.", "Keep your neck neutral."]
    },

    "prone-w-raise": {
      startingPosition: "Lie face down on a bench or mat with elbows bent and arms positioned like a W.",
      execution: ["Draw your shoulder blades gently together.", "Raise your elbows and hands slightly from the floor or bench.", "Maintain the bent-elbow W shape.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Keep your neck relaxed.", "Avoid shrugging.", "Use light or no resistance."]
    },

    "prone-y-raise": {
      startingPosition: "Lie face down on a bench or mat with arms extended diagonally overhead in a Y shape and thumbs facing upward if comfortable.",
      execution: ["Brace gently through your abdomen.", "Raise both arms without shrugging.", "Pause briefly while keeping your neck neutral.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Use very light weights or no weights.", "Avoid excessive lower-back arching.", "Keep movements small and controlled."]
    },

    "pull-up": {
      startingPosition: "Hang from a secure pull-up bar with an overhand grip slightly wider than shoulder width.",
      execution: ["Engage your shoulders and core.", "Pull your body upward by driving your elbows downward.", "Bring your chin above the bar without craning your neck.", "Lower under control."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Avoid excessive swinging.", "Use assistance if needed.", "Do not drop suddenly."]
    },

    "push-up": {
      startingPosition: "Place your hands slightly wider than shoulder width. Extend your legs and form a straight line from head to heels.",
      execution: ["Brace your abdomen and glutes.", "Bend your elbows to lower your chest toward the floor.", "Keep your body aligned.", "Push through your palms to return to the top."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Avoid sagging hips.", "Keep elbows at a comfortable angle.", "Modify on your knees or an elevated surface if needed."]
    },

    "rear-delt-fly": {
      startingPosition: "Hold dumbbells and hinge forward at your hips, keeping your back neutral and arms hanging beneath your chest.",
      execution: ["Keep elbows slightly bent.", "Raise both arms outward.", "Squeeze the rear shoulders and shoulder blades gently.", "Lower slowly."],
      breathing: "Exhale while raising; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Keep your neck neutral.", "Use light weights."]
    },

    "reverse-grip-barbell-row": {
      startingPosition: "Hold a barbell with an underhand grip. Hinge forward at your hips with knees slightly bent and back neutral.",
      execution: ["Allow the bar to hang beneath your shoulders.", "Pull it toward your lower abdomen.", "Keep elbows close to your torso.", "Lower slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Maintain your hip hinge.", "Avoid rounding your back.", "Use controlled resistance."]
    },

    "reverse-grip-lat-pulldown": {
      startingPosition: "Sit at the pulldown station and grip the bar with palms facing you, approximately shoulder-width apart.",
      execution: ["Begin with arms extended.", "Pull the bar toward your upper chest.", "Drive elbows down beside your torso.", "Return slowly overhead."],
      breathing: "Exhale while pulling; inhale while returning.",
      safetyTips: ["Pull in front of your head.", "Avoid leaning excessively backward.", "Keep wrists comfortable."]
    },

    "reverse-pec-deck": {
      startingPosition: "Sit facing the pec-deck machine with chest against the support pad. Grip the handles with arms in front of you.",
      execution: ["Keep a slight bend in your elbows.", "Move your arms outward and backward.", "Squeeze your rear shoulders.", "Return slowly."],
      breathing: "Exhale while opening; inhale while returning.",
      safetyTips: ["Keep your chest supported.", "Avoid shrugging.", "Use a comfortable shoulder range."]
    },

    "rope-hammer-curl": {
      startingPosition: "Stand facing a low cable pulley holding both ends of a rope attachment with palms facing each other.",
      execution: ["Keep elbows beside your torso.", "Curl the rope toward your shoulders.", "Keep your wrists neutral.", "Lower slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Avoid swinging.", "Keep elbows stable.", "Use manageable resistance."]
    },

    "scap-pulls": {
      startingPosition: "Hang from a secure pull-up bar with an overhand grip and arms extended.",
      execution: ["Keep your elbows straight.", "Draw your shoulder blades downward and slightly together.", "Allow your chest to rise slightly.", "Relax the shoulder blades slowly to return to the hang."],
      breathing: "Breathe steadily throughout.",
      safetyTips: ["Keep elbows straight.", "Use small controlled movements.", "Avoid painful shoulder positions."]
    },

    "scap-push-ups": {
      startingPosition: "Begin in a high plank with hands beneath shoulders and elbows straight.",
      execution: ["Keep your elbows locked but not forcefully hyperextended.", "Allow your chest to sink slightly as your shoulder blades move together.", "Push the floor away to spread your shoulder blades.", "Repeat without bending your elbows."],
      breathing: "Inhale as your chest lowers; exhale as you push the floor away.",
      safetyTips: ["Keep your body aligned.", "Use knees-down modification if needed.", "Avoid forcing the shoulder blades through painful ranges."]
    },

    "seal-row": {
      startingPosition: "Lie chest-down on a raised bench with dumbbells or a barbell hanging beneath you.",
      execution: ["Allow your arms to extend.", "Pull the weights toward the underside of the bench.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Ensure the bench provides enough clearance.", "Keep your chest supported.", "Avoid jerking the weights."]
    },

    "seated-cable-row": {
      startingPosition: "Sit at the cable row station with feet on the supports and knees slightly bent. Grip the attachment with arms extended.",
      execution: ["Sit tall and brace your core.", "Pull the attachment toward your lower abdomen.", "Drive elbows backward and squeeze your shoulder blades.", "Extend your arms slowly without rounding your back."],
      breathing: "Exhale while pulling; inhale while extending.",
      safetyTips: ["Avoid rocking your torso excessively.", "Keep your spine neutral.", "Do not round your shoulders forward."]
    },

    "seated-dip-machine": {
      startingPosition: "Adjust the seat and handles so you can sit upright with elbows bent and hands positioned beside your torso.",
      execution: ["Grip the handles firmly.", "Press downward by extending your elbows.", "Pause when your arms are comfortably extended.", "Return slowly as your elbows bend."],
      breathing: "Exhale while pressing down; inhale while returning.",
      safetyTips: ["Adjust the machine to your body.", "Keep shoulders stable.", "Avoid locking your elbows forcefully."]
    },

    "seated-dumbbell-curl": {
      startingPosition: "Sit upright on a bench holding dumbbells at your sides with palms facing forward.",
      execution: ["Keep upper arms close to your torso.", "Curl both dumbbells toward your shoulders.", "Pause briefly.", "Lower slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep your back supported or upright.", "Avoid swinging.", "Use controlled weights."]
    },

    "shoulder-press-machine": {
      startingPosition: "Adjust the seat so the handles align with your shoulders. Sit with your back supported and feet planted.",
      execution: ["Grip the handles.", "Press upward until your arms extend comfortably.", "Pause briefly.", "Lower slowly to shoulder level."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Adjust the seat before starting.", "Keep your back against the pad.", "Avoid forcing shoulder range."]
    },

    "shrugs": {
      startingPosition: "Stand holding dumbbells at your sides or a barbell in front of your thighs.",
      execution: ["Keep your arms straight and neck neutral.", "Raise your shoulders toward your ears.", "Pause briefly at the top.", "Lower your shoulders slowly."],
      breathing: "Exhale while shrugging; inhale while lowering.",
      safetyTips: ["Do not roll your shoulders.", "Avoid bending your elbows.", "Use controlled weight."]
    },

    "single-arm-cable-curl": {
      startingPosition: "Stand facing a low cable pulley holding its handle with one hand, palm facing upward.",
      execution: ["Keep your elbow close to your side.", "Curl your hand toward your shoulder.", "Pause briefly.", "Lower slowly and repeat for the other arm."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep your torso still.", "Avoid twisting.", "Maintain wrist alignment."]
    },

    "single-arm-cable-row": {
      startingPosition: "Stand or sit facing a cable pulley with one hand gripping the handle and arm extended.",
      execution: ["Brace your core.", "Pull your elbow backward toward your torso.", "Squeeze your shoulder blade toward your spine.", "Extend your arm slowly."],
      breathing: "Exhale while rowing; inhale while extending.",
      safetyTips: ["Avoid rotating your torso.", "Keep your shoulder controlled.", "Use a stable stance."]
    },

    "single-arm-overhead-press": {
      startingPosition: "Stand or sit holding one dumbbell or kettlebell at shoulder height with wrist aligned over elbow.",
      execution: ["Brace your abdomen.", "Press the weight overhead.", "Keep your torso from leaning sideways.", "Lower slowly to shoulder height."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Avoid leaning or twisting.", "Keep your ribs controlled.", "Use a comfortable overhead range."]
    },

    "skull-crushers": {
      startingPosition: "Lie on a bench holding an EZ-bar or barbell above your chest with arms extended.",
      execution: ["Keep upper arms relatively stationary.", "Bend your elbows to lower the bar toward your forehead or slightly behind your head.", "Extend your elbows to raise the bar.", "Repeat smoothly."],
      breathing: "Inhale while lowering; exhale while extending.",
      safetyTips: ["Use a spotter when appropriate.", "Keep the bar securely gripped.", "Avoid excessive elbow flare."]
    },

    "smith-machine-bench-press": {
      startingPosition: "Lie on a flat bench beneath the Smith machine. Position the bar above your mid-chest and set safety stops appropriately.",
      execution: ["Grip the bar slightly wider than shoulder width.", "Rotate or unrack it according to the machine design.", "Lower toward your mid-chest.", "Press upward until your arms extend.", "Secure the bar before finishing."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Set safety stops before lifting.", "Check the bar's locking mechanism.", "Keep wrists aligned and feet planted."]
    },

    "smith-machine-bent-over-row": {
      startingPosition: "Stand facing or positioned appropriately relative to the Smith bar. Hinge at your hips and grip the bar with a comfortable grip.",
      execution: ["Maintain a neutral spine and bent knees.", "Pull the bar toward your lower ribs.", "Squeeze your shoulder blades together.", "Lower the bar slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Check the bar's locking mechanism.", "Maintain your hip hinge.", "Avoid rounding your back."]
    },

    "smith-machine-incline-press": {
      startingPosition: "Position an incline bench beneath the Smith machine and set the safety stops. Lie back with the bar above your upper chest.",
      execution: ["Grip the bar slightly wider than shoulder width.", "Unrack according to the machine design.", "Lower toward your upper chest.", "Press upward until your arms extend.", "Secure the bar after the set."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Set safety stops correctly.", "Keep feet planted.", "Avoid excessive shoulder stretch."]
    },

    "smith-machine-overhead-press": {
      startingPosition: "Set the Smith machine bar around shoulder height. Stand or sit beneath it with a comfortable grip and feet stable.",
      execution: ["Unrack the bar safely.", "Brace your core.", "Press the bar overhead.", "Lower under control to shoulder height.", "Re-engage the safety mechanism when finished."],
      breathing: "Exhale while pressing; inhale while lowering.",
      safetyTips: ["Check the machine's locking mechanism.", "Keep your ribs down.", "Avoid forcing your head or shoulders into an uncomfortable position."]
    },

    "sphinx-push-up": {
      startingPosition: "Begin in a forearm plank with elbows beneath shoulders and body aligned from head to heels.",
      execution: ["Press through your palms or forearms to extend your elbows.", "Rise into a high plank while keeping your core engaged.", "Lower back onto your forearms under control.", "Repeat."],
      breathing: "Exhale while pressing up; inhale while lowering.",
      safetyTips: ["Keep your hips from sagging.", "Move smoothly.", "Modify on your knees if necessary."]
    },

    "spider-curl": {
      startingPosition: "Lie chest-down on an incline bench with arms hanging vertically and dumbbells held with palms facing forward.",
      execution: ["Keep upper arms hanging in place.", "Curl the dumbbells toward your shoulders.", "Squeeze your biceps briefly.", "Lower slowly."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep chest supported.", "Avoid swinging.", "Use manageable weights."]
    },

    "standing-cable-chest-press": {
      startingPosition: "Set cable pulleys around chest height. Stand facing away from the machine holding both handles beside your chest.",
      execution: ["Step forward into a stable staggered stance.", "Brace your core.", "Press both handles forward until your arms extend.", "Return slowly to the starting position."],
      breathing: "Exhale while pressing; inhale while returning.",
      safetyTips: ["Keep your torso stable.", "Avoid arching your lower back.", "Check cable attachments before starting."]
    },

    "straight-arm-pulldown": {
      startingPosition: "Stand facing a high cable pulley holding a straight bar or rope with arms extended in front of you.",
      execution: ["Keep a slight bend in your elbows.", "Pull the attachment downward in an arc toward your thighs.", "Keep your arms relatively straight.", "Return slowly overhead."],
      breathing: "Exhale while pulling down; inhale while returning.",
      safetyTips: ["Avoid turning it into a triceps pushdown.", "Keep your torso stable.", "Do not use excessive weight."]
    },

    "superman-pulldown": {
      startingPosition: "Lie face down on a mat with arms extended overhead and legs comfortably extended.",
      execution: ["Gently lift your arms and upper chest if comfortable.", "Bend your elbows and draw them toward your sides in a pulldown motion.", "Squeeze your shoulder blades together.", "Extend your arms overhead and lower under control."],
      breathing: "Exhale while drawing your elbows down; inhale while extending.",
      safetyTips: ["Keep the movement gentle.", "Avoid excessive lower-back extension.", "Keep your neck neutral."]
    },

    "suspension-biceps-curl": {
      startingPosition: "Hold suspension trainer handles with palms facing upward. Lean backward with arms extended and body aligned.",
      execution: ["Keep elbows raised or positioned in front of your torso as appropriate.", "Bend your elbows to bring your hands toward your forehead or shoulders.", "Maintain a rigid body position.", "Extend your arms slowly."],
      breathing: "Exhale while curling; inhale while extending.",
      safetyTips: ["Check the suspension anchor.", "Keep your body aligned.", "Adjust your foot position to control difficulty."]
    },

    "suspension-chest-press": {
      startingPosition: "Face away from the suspension anchor holding the handles at chest height. Lean forward with arms extended and body straight.",
      execution: ["Bend your elbows to lower your chest between the handles.", "Keep your body aligned.", "Press through the handles to extend your arms.", "Return to the starting position."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Check the anchor and straps.", "Prevent your hips from sagging.", "Adjust your stance to reduce difficulty if needed."]
    },

    "suspension-row": {
      startingPosition: "Face the suspension anchor and hold the handles with arms extended. Lean backward while keeping your body straight.",
      execution: ["Brace your abdomen.", "Pull your chest toward the handles.", "Drive your elbows backward.", "Lower slowly by extending your arms."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Keep your body aligned.", "Check the suspension system.", "Move your feet to adjust difficulty."]
    },

    "suspension-triceps-extension": {
      startingPosition: "Face away from the suspension anchor and hold the handles with arms extended in front of you. Lean forward slightly.",
      execution: ["Keep upper arms in line with your body.", "Bend your elbows to bring your hands toward your forehead.", "Extend your elbows to push your body away from the handles.", "Return slowly."],
      breathing: "Inhale while bending; exhale while extending.",
      safetyTips: ["Keep your body aligned.", "Avoid flaring your elbows excessively.", "Adjust your stance for manageable resistance."]
    },

    "t-bar-row": {
      startingPosition: "Stand over or beside the T-bar row machine with feet stable. Grip the handles and hinge forward with a neutral spine.",
      execution: ["Allow the weight to lower with arms extended.", "Pull the handles toward your torso.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while rowing; inhale while lowering.",
      safetyTips: ["Maintain a neutral spine.", "Avoid jerking the load.", "Use a stable stance."]
    },

    "table-inverted-row": {
      startingPosition: "Lie beneath a sturdy, non-slip table that can safely support your body weight. Grip its edge with both hands.",
      execution: ["Keep your body aligned and heels on the floor.", "Pull your chest toward the underside of the table.", "Squeeze your shoulder blades together.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Only use a structurally secure table that cannot tip or slide.", "Check its stability before every set.", "Stop if the support moves."]
    },

    "towel-row": {
      startingPosition: "Loop a strong towel around a secure support or hold both ends around a suitable fixed anchor. Lean backward with feet planted.",
      execution: ["Keep your body aligned.", "Pull your chest toward the anchor by bending your elbows.", "Squeeze your shoulder blades together.", "Extend your arms slowly."],
      breathing: "Exhale while pulling; inhale while extending.",
      safetyTips: ["Use a strong, undamaged towel.", "Ensure the anchor cannot move or break.", "Avoid using an unsecured door or weak support."]
    },

    "tricep-pushdowns": {
      startingPosition: "Stand facing a high cable pulley with a bar or rope attachment. Hold it with elbows bent beside your torso.",
      execution: ["Keep upper arms close to your sides.", "Push the attachment downward by extending your elbows.", "Pause when your arms are straight.", "Return slowly."],
      breathing: "Exhale while pushing down; inhale while returning.",
      safetyTips: ["Keep elbows stationary.", "Avoid leaning your body weight into the cable.", "Use controlled resistance."]
    },

    "upright-row": {
      startingPosition: "Stand holding a barbell or dumbbells in front of your thighs with a comfortable grip.",
      execution: ["Pull the weight upward along your torso.", "Allow your elbows to move outward.", "Stop at a comfortable height.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Avoid forcing your elbows excessively high.", "Use a comfortable grip width.", "Stop if shoulder discomfort occurs."]
    },

    "wall-push-up": {
      startingPosition: "Stand facing a wall at arm's length. Place your palms on the wall slightly wider than shoulder width.",
      execution: ["Keep your body aligned.", "Bend your elbows to bring your chest toward the wall.", "Keep your heels grounded.", "Push through your hands to return upright."],
      breathing: "Inhale while approaching the wall; exhale while pushing away.",
      safetyTips: ["Use a stable floor.", "Keep your body straight.", "Adjust your distance from the wall to control difficulty."]
    },

    "wide-grip-bench-press": {
      startingPosition: "Lie on a flat bench and grip the bar wider than your standard bench press grip, within a comfortable shoulder range.",
      execution: ["Unrack the bar carefully.", "Lower it toward your chest with elbows controlled.", "Press upward until your arms extend.", "Maintain stable contact with the bench."],
      breathing: "Inhale while lowering; exhale while pressing.",
      safetyTips: ["Avoid an excessively wide grip.", "Use a spotter or safety supports.", "Do not force shoulder extension."]
    },

    "wide-grip-pull-up": {
      startingPosition: "Hang from a secure bar using an overhand grip wider than shoulder width.",
      execution: ["Engage your shoulders.", "Pull your body upward by driving your elbows down and outward.", "Bring your upper chest toward the bar as your mobility allows.", "Lower slowly."],
      breathing: "Exhale while pulling; inhale while lowering.",
      safetyTips: ["Use a comfortable grip width.", "Avoid excessive swinging.", "Use assistance if needed."]
    },

    "wide-push-up": {
      startingPosition: "Begin in a push-up position with hands placed wider than shoulder width and body aligned.",
      execution: ["Brace your core.", "Bend your elbows to lower your chest toward the floor.", "Keep shoulders controlled.", "Push through your palms to return to the starting position."],
      breathing: "Inhale while lowering; exhale while pushing up.",
      safetyTips: ["Do not place hands excessively wide.", "Keep hips aligned.", "Modify the range if shoulders become uncomfortable."]
    },

    "zottman-curl": {
      startingPosition: "Stand holding dumbbells at your sides with palms facing forward.",
      execution: ["Curl both dumbbells upward with palms facing up.", "At the top, rotate your wrists so palms face downward.", "Lower the dumbbells slowly with the palms facing down.", "Rotate back to the starting grip before repeating."],
      breathing: "Exhale while curling; inhale while lowering.",
      safetyTips: ["Keep elbows close to your torso.", "Rotate wrists smoothly.", "Use lighter weights than a standard curl if necessary."]
    }

  };

  function getById(id) {
    return exercises[id] || null;
  }

  function getAll() {
    return exercises;
  }

  function getCount() {
    return Object.keys(exercises).length;
  }

  function has(id) {
    return Object.prototype.hasOwnProperty.call(exercises, id);
  }

  return {
    getById,
    getAll,
    getCount,
    has
  };

})();

/* ========================================
   END UPPER BODY INSTRUCTIONS
======================================== */
