
/* ========================================
   ASCEND - FULL BODY EXERCISE INSTRUCTIONS
   Category: Full Body Workout
   Source: Original Exercise Library IDs
======================================== */

window.ExerciseInstructions = window.ExerciseInstructions || {};

window.ExerciseInstructions.fullBody = (() => {

  const exercises = {

    "bear-crawl": {
      startingPosition:
        "Begin on your hands and knees. Position your hands beneath your shoulders and knees beneath your hips. Lift your knees slightly off the floor while keeping your back neutral.",

      execution: [
        "Move your right hand and left foot forward together.",
        "Follow with your left hand and right foot.",
        "Keep your knees close to the floor without touching it.",
        "Continue crawling with controlled, alternating movements."
      ],

      breathing:
        "Breathe steadily throughout the movement. Avoid holding your breath.",

      safetyTips: [
        "Keep your spine neutral and abdomen braced.",
        "Avoid allowing your hips to rise excessively.",
        "Keep movements controlled rather than rushing.",
        "Stop if you experience wrist, shoulder or back pain."
      ]
    },

    "battle-rope-double-waves": {
      startingPosition:
        "Stand facing the rope anchor with your feet approximately shoulder-width apart. Hold one rope end in each hand. Bend your knees slightly and hinge your hips into an athletic stance.",

      execution: [
        "Raise both hands together to approximately chest or shoulder height.",
        "Drive both arms downward simultaneously to create waves in the ropes.",
        "Allow your arms to rise again under control.",
        "Repeat the synchronized up-and-down movement while maintaining your stance."
      ],

      breathing:
        "Breathe rhythmically throughout the exercise. Exhale naturally during the downward effort.",

      safetyTips: [
        "Keep your knees slightly bent and core engaged.",
        "Avoid rounding your lower back.",
        "Use a wave height and pace you can maintain.",
        "Avoid excessive shoulder tension."
      ]
    },

    "dumbbell-thruster": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart. Hold a dumbbell in each hand at shoulder height with palms facing inward or slightly forward. Keep your elbows comfortably positioned beneath the weights.",

      execution: [
        "Brace your core and lower into a controlled squat.",
        "Keep your heels grounded and knees tracking in line with your toes.",
        "Drive through your feet to stand.",
        "As you rise, press both dumbbells overhead until your arms are extended comfortably.",
        "Lower the dumbbells back to shoulder height and begin the next repetition."
      ],

      breathing:
        "Inhale during the squat. Exhale as you stand and press overhead.",

      safetyTips: [
        "Keep your torso braced throughout the movement.",
        "Avoid allowing your knees to collapse inward.",
        "Do not excessively arch your lower back during the overhead press.",
        "Use dumbbells you can control through both the squat and press."
      ]
    },

    "hang-clean": {
      startingPosition:
        "Stand with feet approximately hip-width apart. Hold the barbell with a secure overhand grip in front of your thighs. Brace your core and keep your shoulders positioned over the bar.",

      execution: [
        "Hinge at your hips and bend your knees slightly to lower the bar into the hang position.",
        "Drive through your feet and extend your hips and knees explosively.",
        "Keep the bar close to your body as it travels upward.",
        "Pull yourself beneath the bar and rotate your elbows forward to receive it across your shoulders.",
        "Stand fully with the bar securely supported in the front rack position."
      ],

      breathing:
        "Brace and inhale before initiating the pull. Exhale after securing the catch and regaining a stable standing position.",

      safetyTips: [
        "Learn the movement with light loads before increasing weight.",
        "Keep the bar close to your body.",
        "Receive the bar with your elbows forward and wrists in a comfortable position.",
        "Avoid pulling with your lower back.",
        "This is a technical Olympic lift. Learn proper technique with qualified coaching before attempting heavy loads."
      ]
    },

    "kettlebell-clean": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart and the kettlebell on the floor between or slightly in front of your feet. Hinge at your hips and grip the handle with one hand.",

      execution: [
        "Hike the kettlebell backward between your legs.",
        "Drive through your hips to send the kettlebell forward and upward.",
        "Keep the kettlebell close to your body as your elbow bends.",
        "Guide your hand around the handle so the kettlebell settles gently against your forearm in the rack position.",
        "Stabilize before lowering the kettlebell or beginning another repetition."
      ],

      breathing:
        "Inhale during the backswing. Exhale during the hip drive and clean.",

      safetyTips: [
        "Generate power from your hips rather than lifting mainly with your arm.",
        "Keep your wrist neutral in the rack position.",
        "Avoid allowing the kettlebell to flip forcefully over your hand.",
        "Maintain a stable spine and controlled backswing."
      ]
    },

    "kettlebell-snatch": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart and the kettlebell on the floor in front of you. Hinge at your hips and grip the handle with one hand.",

      execution: [
        "Hike the kettlebell backward between your legs.",
        "Drive your hips forward to accelerate the kettlebell upward.",
        "Keep the kettlebell close as you guide your hand through the handle.",
        "Allow the kettlebell to rotate smoothly around your wrist.",
        "Finish with the kettlebell stabilized overhead and your arm extended.",
        "Lower it under control by guiding it back into a backswing."
      ],

      breathing:
        "Inhale during the backswing. Exhale during the powerful hip drive and overhead lockout. Breathe steadily during the controlled descent.",

      safetyTips: [
        "Master the kettlebell swing and clean before progressing to the snatch.",
        "Keep the kettlebell close to your body.",
        "Avoid striking your forearm with the kettlebell.",
        "Keep your wrist neutral and shoulder stable overhead.",
        "Do not force an overhead position that causes excessive back arching.",
        "Use light loads and qualified coaching while learning this technical movement."
      ]
    },

    "kettlebell-swing": {
      startingPosition:
        "Stand with feet slightly wider than hip-width apart. Place the kettlebell on the floor slightly in front of you. Hinge at your hips and grip the handle with both hands.",

      execution: [
        "Hike the kettlebell backward between your thighs.",
        "Drive your hips forward to propel the kettlebell upward.",
        "Allow the kettlebell to swing naturally to approximately chest height.",
        "Let it descend while hinging your hips backward.",
        "Repeat the hip-driven movement without turning it into a squat or an arm raise."
      ],

      breathing:
        "Inhale during the backswing. Exhale during the hip drive and upward swing.",

      safetyTips: [
        "Generate movement from your hips, not your shoulders.",
        "Maintain a neutral spine throughout the hinge.",
        "Keep your arms relaxed rather than lifting the kettlebell manually.",
        "Avoid squatting excessively during the backswing.",
        "Stop if you cannot maintain control of the kettlebell."
      ]
    },

    "medicine-ball-slam": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart and hold a suitable medicine ball with both hands in front of your body.",

      execution: [
        "Raise the medicine ball overhead while extending your body comfortably.",
        "Brace your abdomen and hinge slightly at your hips.",
        "Drive your arms downward and slam the ball firmly onto the floor in front of you.",
        "Allow your knees and hips to bend naturally as you follow through.",
        "Retrieve the ball safely and reset for the next repetition."
      ],

      breathing:
        "Inhale while raising the ball. Exhale forcefully during the slam.",

      safetyTips: [
        "Use a medicine ball specifically designed for slamming.",
        "Keep your feet stable throughout the movement.",
        "Avoid excessive backward arching when raising the ball.",
        "Do not slam the ball directly toward your feet.",
        "Pick up the ball using a controlled hip hinge."
      ]
    },

    "power-clean": {
      startingPosition:
        "Stand with feet approximately hip-width apart and the barbell over the middle of your feet. Grip the bar securely just outside your legs. Bend your hips and knees while keeping your back neutral and shoulders slightly ahead of the bar.",

      execution: [
        "Brace your core and push through your feet to begin the pull.",
        "Extend your knees and hips while keeping the bar close to your body.",
        "As the bar passes your thighs, accelerate by extending your hips and ankles.",
        "Pull yourself underneath the bar and rotate your elbows forward.",
        "Receive the bar across your shoulders in a partial squat position.",
        "Stand fully to complete the lift."
      ],

      breathing:
        "Brace before the pull. Exhale after securing the catch and standing upright.",

      safetyTips: [
        "Learn the movement with an unloaded or light bar first.",
        "Maintain a neutral spine and keep the bar close.",
        "Avoid using your arms to curl the bar upward.",
        "Receive the bar with a stable front rack position.",
        "This is a technical Olympic lift. Seek qualified coaching before progressing to heavy loads."
      ]
    },

    "push-jerk": {
      startingPosition:
        "Stand with feet approximately hip-width apart. Hold the barbell in the front rack position with elbows slightly forward, core braced and feet firmly planted.",

      execution: [
        "Bend your knees slightly while keeping your torso upright.",
        "Drive forcefully through your legs to propel the bar upward.",
        "As the bar rises, quickly bend your knees and move your body underneath it.",
        "Receive the bar overhead with both arms extended and knees slightly bent.",
        "Stabilize the bar before standing fully upright.",
        "Lower the bar safely back to the front rack position."
      ],

      breathing:
        "Inhale and brace before the dip. Exhale after securing the overhead position.",

      safetyTips: [
        "Keep the dip vertical rather than allowing your chest to fall forward.",
        "Maintain a stable and balanced foot position.",
        "Lock out overhead only within a comfortable shoulder range.",
        "Avoid pressing the bar forward or allowing it to drift behind you.",
        "Learn the technique with light loads and qualified coaching."
      ]
    },

    "push-press": {
      startingPosition:
        "Stand with feet approximately hip-width apart. Hold the barbell in the front rack position with elbows slightly forward and core braced.",

      execution: [
        "Bend your knees slightly while keeping your torso upright.",
        "Drive forcefully through your legs to send the bar upward.",
        "Continue pressing with your arms until the bar is overhead.",
        "Finish with your arms extended and the bar balanced over your shoulders and midfoot.",
        "Lower the bar under control to the front rack position."
      ],

      breathing:
        "Inhale and brace before the dip. Exhale during the upward drive and press.",

      safetyTips: [
        "Keep your torso upright during the dip.",
        "Avoid turning the dip into a deep squat.",
        "Keep your core engaged to prevent excessive lower-back arching.",
        "Do not force an uncomfortable overhead position.",
        "Use a manageable load and maintain control when lowering the bar."
      ]
    },

    "snatch": {
      startingPosition:
        "Stand with feet approximately hip-width apart and the barbell over the middle of your feet. Use a wide overhand grip. Bend your hips and knees while maintaining a neutral spine.",

      execution: [
        "Brace your core and push through your feet to begin the pull.",
        "Extend your knees and hips while keeping the bar close to your body.",
        "Accelerate the bar as it passes your thighs using powerful hip extension.",
        "Pull yourself underneath the bar while rotating your arms into a wide overhead position.",
        "Receive the bar overhead in a stable squat position.",
        "Stand fully while maintaining control of the bar overhead."
      ],

      breathing:
        "Brace before initiating the lift. Breathe steadily while stabilizing the overhead position and exhale after completing the lift.",

      safetyTips: [
        "Master the movement progressively, beginning with technique drills.",
        "Maintain a neutral spine during the pull.",
        "Keep the bar close to your body.",
        "Ensure the shoulders and wrists can comfortably support the overhead position.",
        "Do not attempt heavy snatches without qualified coaching and proper technique."
      ]
    },

    "thruster": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart. Hold the barbell in the front rack position with elbows slightly forward, core braced and feet firmly planted.",

      execution: [
        "Lower into a controlled front squat while keeping your chest upright.",
        "Descend to a comfortable depth while maintaining balance.",
        "Drive through your feet to stand.",
        "Use the momentum from standing to press the barbell overhead.",
        "Finish with your arms extended and the bar balanced overhead.",
        "Lower the bar back to the front rack position before the next repetition."
      ],

      breathing:
        "Inhale during the squat. Exhale as you stand and drive the bar overhead.",

      safetyTips: [
        "Keep your elbows forward during the squat.",
        "Prevent your knees from collapsing inward.",
        "Maintain a braced core during the overhead press.",
        "Avoid excessive lower-back arching.",
        "Choose a load you can safely squat and press."
      ]
    },

    "turkish-get-up": {
      startingPosition:
        "Lie on your back with one arm extended vertically, holding a kettlebell or suitable weight. Bend the knee on the same side as the loaded arm and place that foot firmly on the floor. Extend the opposite arm out to the side.",

      execution: [
        "Keep your eyes on the weight and roll slightly onto the opposite forearm.",
        "Press through your supporting hand to lift your torso into a seated position.",
        "Lift your hips and sweep the straight leg underneath your body.",
        "Position yourself in a stable half-kneeling stance.",
        "Bring your torso upright while maintaining the weight overhead.",
        "Stand up by driving through the front foot.",
        "Reverse each step slowly and deliberately to return to the starting position."
      ],

      breathing:
        "Breathe steadily throughout the movement. Avoid holding your breath during transitions.",

      safetyTips: [
        "Practice the movement without weight before using a kettlebell.",
        "Keep the loaded arm stable and vertically aligned.",
        "Move slowly through every transition.",
        "Maintain control of the weight before changing positions.",
        "Do not force shoulder, hip or wrist positions.",
        "Use qualified coaching when learning the loaded version."
      ]
    },

    "squat-thrust": {
      startingPosition:
        "Stand with feet approximately shoulder-width apart. Keep your arms relaxed and prepare to place your hands on the floor.",

      execution: [
        "Bend your hips and knees and place both hands on the floor in front of your feet.",
        "Jump or step both feet backward into a strong plank position.",
        "Keep your body aligned from head to heels.",
        "Jump or step both feet forward toward your hands.",
        "Stand upright to complete the repetition."
      ],

      breathing:
        "Breathe steadily throughout the movement. Exhale during the effort of returning to standing.",

      safetyTips: [
        "Keep your abdomen engaged in the plank position.",
        "Avoid allowing your hips to sag toward the floor.",
        "Land softly when jumping your feet forward or backward.",
        "Use step-back and step-forward variations if needed.",
        "Maintain control rather than rushing through repetitions."
      ]
    },

    "muscle-up": {
      startingPosition:
        "Begin hanging from a secure pull-up bar with a firm grip, arms extended and shoulders engaged. Use a grip and technique appropriate for the bar or rings being used.",

      execution: [
        "Initiate a controlled pull by engaging your back and shoulders.",
        "Pull your chest toward the bar while maintaining body control.",
        "Bring your chest forward and transition your shoulders over the bar.",
        "Rotate your wrists and elbows into a stable support position.",
        "Press down through your hands until your arms are extended above the bar.",
        "Lower yourself under control to the starting hang."
      ],

      breathing:
        "Exhale during the pull and transition. Inhale during the controlled descent.",

      safetyTips: [
        "Develop strong pull-ups and dips before attempting a muscle-up.",
        "Use a secure bar or rings designed for the exercise.",
        "Avoid uncontrolled swinging or excessive kipping.",
        "Keep the transition smooth and protect your shoulders.",
        "Use a qualified spotter or coach when learning.",
        "Do not attempt the movement if you cannot safely control the descent."
      ]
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
   END FULL BODY INSTRUCTIONS
======================================== */
