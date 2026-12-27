
/* ========================================
   ASCEND - EXERCISE CATEGORY MAP
   Explicit exercise classification
======================================== */

const ExerciseCategoryMap = (() => {

    const categories = {
        fullBody: {
            id: "fullBody",
            name: "Full Body Workout",
            description: "Train multiple muscle groups together."
        },
        upperBody: {
            id: "upperBody",
            name: "Upper Body",
            description: "Build upper-body strength."
        },
        lowerBody: {
            id: "lowerBody",
            name: "Lower Body",
            description: "Build lower-body strength."
        },
        core: {
            id: "core",
            name: "Core Workout",
            description: "Build stability and core strength."
        },
        flexibility: {
            id: "flexibility",
            name: "Flexibility & Mobility",
            description: "Improve mobility and flexibility."
        },
        conditioning: {
            id: "conditioning",
            name: "Conditioning",
            description: "Cardio and athletic conditioning."
        }
    };

    const assignments = {};

    function assign(category, ids) {
        ids.trim().split(/\s+/).forEach(id => {
            if (id) assignments[id] = category;
        });
    }

    /* FULL BODY */

    assign("fullBody", `
        bear-crawl
        battle-rope-double-waves
        burpees
        dumbbell-thruster
        hang-clean
        kettlebell-clean
        kettlebell-snatch
        kettlebell-swing
        medicine-ball-slam
        power-clean
        push-jerk
        push-press
        snatch
        thruster
        turkish-get-up
        squat-thrust
        muscle-up
    `);

    /* UPPER BODY */

    assign("upperBody", `
        alternating-dumbbell-curl
        archer-push-up
        arnold-press
        assisted-dip-machine
        assisted-pull-up
        backpack-biceps-curl
        backpack-row
        band-bicep-curl
        band-chest-press
        band-external-rotation
        band-internal-rotation
        band-lat-pulldown
        band-lateral-raise
        band-overhead-press
        band-pull-apart
        band-row
        band-tricep-pushdown
        barbell-curl
        barbell-floor-press
        barbell-pullover
        bench-dip
        bench-press
        bent-over-row
        biceps-curl
        cable-crossover
        cable-curl
        cable-external-rotation
        cable-fly-high-to-low
        cable-fly-low-to-high
        cable-front-raise
        cable-internal-rotation
        cable-lateral-raise
        cable-overhead-triceps-extension
        cable-shrug
        cable-triceps-kickback
        cable-upright-row
        cable-y-raise
        chest-press-machine
        chest-supported-dumbbell-row
        chest-supported-t-bar-row
        chin-up
        clap-push-up
        close-grip-bench-press
        close-grip-lat-pulldown
        concentration-curl
        cross-body-hammer-curl
        decline-bench-press
        decline-push-up
        deficit-push-up
        diamond-push-up
        dips
        doorway-row
        dumbbell-chest-press
        dumbbell-decline-press
        dumbbell-floor-press
        dumbbell-fly
        dumbbell-kickback
        dumbbell-preacher-curl
        dumbbell-pullover
        dumbbell-shoulder-press
        dumbbell-skull-crusher
        dumbbell-squeeze-press
        ez-bar-curl
        face-pulls
        feet-elevated-inverted-row
        front-raises
        hammer-curls
        handstand-push-up
        hindu-push-up
        incline-bench-press
        incline-dumbbell-curl
        incline-dumbbell-fly
        incline-dumbbell-press
        incline-push-up
        inverted-row
        kettlebell-press
        kettlebell-row
        knee-push-up
        landmine-press
        lat-pulldown
        lateral-raises
        machine-high-row
        machine-lateral-raise
        machine-preacher-curl
        machine-pullover
        machine-row
        machine-triceps-extension
        meadows-row
        negative-pull-up
        neutral-grip-pull-up
        overhead-press
        overhead-triceps-extension
        pec-deck
        pendlay-row
        pike-push-up
        plate-front-raise
        plate-loaded-incline-chest-press
        preacher-curl
        prone-t-raise
        prone-w-raise
        prone-y-raise
        pull-up
        push-up
        rear-delt-fly
        reverse-grip-barbell-row
        reverse-grip-lat-pulldown
        reverse-pec-deck
        rope-hammer-curl
        scap-pulls
        scap-push-ups
        seal-row
        seated-cable-row
        seated-dip-machine
        seated-dumbbell-curl
        shoulder-press-machine
        shrugs
        single-arm-cable-curl
        single-arm-cable-row
        single-arm-overhead-press
        skull-crushers
        smith-machine-bench-press
        smith-machine-bent-over-row
        smith-machine-incline-press
        smith-machine-overhead-press
        sphinx-push-up
        spider-curl
        standing-cable-chest-press
        straight-arm-pulldown
        superman-pulldown
        suspension-biceps-curl
        suspension-chest-press
        suspension-row
        suspension-triceps-extension
        t-bar-row
        table-inverted-row
        towel-row
        tricep-pushdowns
        upright-row
        wall-push-up
        wide-grip-bench-press
        wide-grip-pull-up
        wide-push-up
        zottman-curl
    `);

    /* LOWER BODY */

    assign("lowerBody", `
        band-deadlift
        band-glute-kickback
        band-leg-extension
        band-lying-leg-curl
        band-squat
        band-lateral-walk
        banded-glute-bridge
        barbell-glute-bridge
        barbell-lunge
        barbell-reverse-lunge
        barbell-split-squat
        barbell-step-up
        belt-squat
        bodyweight-good-mornings
        bodyweight-hip-thrust
        bodyweight-squat
        box-squat
        bulgarian-split-squat
        calf-raises
        clamshells
        cossack-squat
        curtsy-lunge
        deadlift
        donkey-kicks
        dumbbell-calf-raise
        dumbbell-deadlift
        dumbbell-hip-thrust
        dumbbell-lunge
        dumbbell-reverse-lunge
        dumbbell-romanian-deadlift
        dumbbell-squat
        dumbbell-step-up
        fire-hydrants
        frog-pumps
        front-squat
        glute-bridge
        glute-bridge-march
        glute-ham-raise
        glute-squeeze
        goblet-squat
        good-morning
        hack-squat
        hamstring-walkout
        hindu-squat
        hip-abduction-machine
        hip-adduction-machine
        hip-thrust-machine
        hip-thrusts
        jump-lunge
        jump-squat
        kettlebell-deadlift
        kettlebell-goblet-lunge
        kettlebell-goblet-squat
        kettlebell-romanian-deadlift
        kettlebell-sumo-deadlift
        landmine-romanian-deadlift
        landmine-squat
        lateral-lunge
        lateral-step-up
        leg-curl
        leg-extension
        leg-press
        leg-press-calf-raise
        machine-glute-kickback
        nordic-hamstring-curl
        pendulum-squat
        pistol-squat
        rack-pull
        reverse-hyperextension
        reverse-lunge
        reverse-nordic
        romanian-deadlift
        seated-calf-raise
        seated-calf-raise-machine
        seated-knee-extension
        seated-leg-curl
        seated-leg-press
        side-lying-leg-raise
        single-leg-calf-raise
        single-leg-glute-bridge
        single-leg-leg-press
        single-leg-romanian-deadlift
        sissy-squat
        sliding-hamstring-curl
        smith-machine-calf-raise
        smith-machine-hip-thrust
        smith-machine-lunge
        smith-machine-romanian-deadlift
        smith-machine-squat
        squat
        stability-ball-hamstring-curl
        stability-ball-wall-squat
        standing-cable-hip-abduction
        standing-calf-raise-machine
        standing-hamstring-curl
        standing-hip-abduction
        standing-leg-curl-machine
        step-down
        step-ups
        sumo-deadlift
        sumo-squat
        suspension-assisted-squat
        suspension-hamstring-curl
        trap-bar-deadlift
        v-squat
        wall-sit
        wall-tibialis-raise
        zercher-squat
    `);

    /* CORE */

    assign("core", `
        ab-wheel-rollout
        band-pallof-press
        bear-plank
        bicycle-crunch
        bird-dog
        cable-crunch
        cable-woodchopper
        captains-chair-knee-raise
        copenhagen-plank
        crunches
        dead-bug
        decline-crunch
        decline-sit-up
        dragon-flag
        dumbbell-side-bend
        flutter-kicks
        hanging-knee-raise
        hanging-leg-raise
        heel-taps
        hollow-body-hold
        hollow-body-rock
        horizontal-cable-twist
        knee-plank
        knee-side-plank
        l-sit
        leg-raises
        machine-abdominal-crunch
        mountain-climbers
        oblique-crunch
        overhead-carry
        overhead-lat-side-bend
        pallof-press
        plank
        plank-jack
        plank-shoulder-tap
        plank-up-down
        plate-pinch-hold
        renegade-row
        reverse-crunch
        reverse-plank
        russian-twists
        seated-knee-tuck
        seated-spinal-twist
        side-plank
        side-plank-hip-dip
        side-plank-leg-raise
        suitcase-carry
        stability-ball-crunch
        stability-ball-knee-tuck
        stability-ball-pike
        stability-ball-rollout
        standing-twister
        toes-to-bar
        v-up
        windshield-wipers
    `);

    /* FLEXIBILITY & MOBILITY */

    assign("flexibility", `
        adductor-rock-backs
        ankle-circles
        ankle-rocks
        arm-circles
        arm-crossovers
        band-ankle-dorsiflexion
        band-dislocates
        butterfly-stretch
        cat-cow
        childs-pose
        cobra-stretch
        cross-body-shoulder-stretch
        dead-hang
        doorway-chest-stretch
        downward-dog
        figure-four-stretch
        foam-rolling-quads
        foam-rolling-upper-back
        inchworm
        kneeling-hip-flexor-stretch
        knees-to-chest
        leg-swings
        lying-spinal-twist
        neck-side-stretch
        ninety-ninety-hip-stretch
        overhead-triceps-stretch
        pigeon-stretch
        reverse-snow-angels
        seated-hamstring-stretch
        seated-spinal-twist
        shoulder-blade-squeezes
        side-lunge-adductor-stretch
        standing-hamstring-stretch
        standing-quad-stretch
        thoracic-extensions
        thoracic-rotations
        toe-touches
        towel-wring
        wrist-extensor-stretch
        wrist-flexor-stretch
        wall-calf-stretch
        wall-slides
    `);

    /* CONDITIONING */

    assign("conditioning", `
        air-bike
        box-jump
        broad-jump
        butt-kicks
        elliptical
        high-knees
        jumping-jacks
        jump-rope
        marching-in-place
        medicine-ball-chest-pass
        rowing-machine
        shadow-boxing
        skater-jump
        ski-machine
        stair-climber
        stationary-bike
        step-jack
        standing-knee-drive
        treadmill-incline-walk
        treadmill-run
        tuck-jump
        jump-lunge
        jump-squat
        burpees
    `);

/* =====================================
   ADDITIONAL EXERCISES
===================================== */

assign("fullBody", `
    dumbbell-push-press
    overhead-squat
`);

assign("upperBody", `
    dumbbell-reverse-wrist-curl
    dumbbell-row
    dumbbell-scaption
    dumbbell-shrug
    dumbbell-upright-row
    dumbbell-wrist-curl
    lateral-neck-raise
    neck-extension
    neck-flexion
    reverse-curl
    reverse-wrist-curl
    smith-machine-shrug
    wrist-curl
    wrist-roller
    wall-handstand-hold
`);

assign("lowerBody", `
    cable-kickback
    cable-pull-through
    crab-walk
    leg-press-moving-plate
    tibialis-raise-machine
    back-extensions
`);

assign("core", `
    kettlebell-windmill
    landmine-rotation
    sit-up
    superman
`);

assign("flexibility", `
    squat-to-stand
`);

assign("conditioning", `
    dumbbell-front-rack-carry
    farmers-walk
`);  
    /* WARM-UP / ACTIVATION */

    const warmUps = [
        "ankle-circles",
        "ankle-rocks",
        "arm-circles",
        "arm-crossovers",
        "band-dislocates",
        "band-pull-apart",
        "butt-kicks",
        "cat-cow",
        "inchworm",
        "leg-swings",
        "marching-in-place",
        "scap-pulls",
        "scap-push-ups",
        "shoulder-blade-squeezes",
        "squat-to-stand",
        "wall-slides"
    ];

    /* LOOKUP */

    function getCategory(id) {
        return assignments[id] || null;
    }

    function getByCategory(category, exercises) {
        return exercises.filter(exercise =>
            assignments[exercise.id] === category
        );
    }

    function getWarmUps() {
        return warmUps.slice();
    }

    function getAllAssignments() {
        return { ...assignments };
    }

    function getStats() {
        const stats = {};

        Object.keys(categories).forEach(key => {
            stats[key] = Object.values(assignments)
                .filter(value => value === key).length;
        });

        return stats;
    }

    function findMissing(exercises) {
        return exercises
            .filter(exercise => !assignments[exercise.id])
            .map(exercise => exercise.id);
    }

    return {
        categories,
        assignments,
        warmUps,
        getCategory,
        getByCategory,
        getWarmUps,
        getAllAssignments,
        getStats,
        findMissing
    };

})();

/* GLOBAL EXPORT */

window.ExerciseCategoryMap = ExerciseCategoryMap;
