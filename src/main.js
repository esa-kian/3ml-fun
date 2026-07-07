import * as THREE from "./vendor/three.module.min.js";
import "./style.css";

const canvas = document.querySelector("#scene");
const startScreen = document.querySelector("#start-screen");
const endScreen = document.querySelector("#end-screen");
const hud = document.querySelector("#hud");
const pauseCard = document.querySelector("#pause-card");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const vibeValue = document.querySelector("#vibe-value");
const vibeFill = document.querySelector("#vibe-fill");
const revivedValue = document.querySelector("#revived-value");
const chargeValue = document.querySelector("#charge-value");
const zoneValue = document.querySelector("#zone-value");
const objectiveText = document.querySelector("#objective-text");
const targetCard = document.querySelector("#target-card");
const targetTag = document.querySelector("#target-tag");
const targetName = document.querySelector("#target-name");
const targetDistance = document.querySelector("#target-distance");
const interactionPrompt = document.querySelector("#interaction-prompt");
const interactionText = document.querySelector("#interaction-text");
const radioPanel = document.querySelector("#radio-panel");
const radioStatus = document.querySelector("#radio-status");
const soundcloudPlayer = document.querySelector("#soundcloud-player");
const speechLayer = document.querySelector("#speech-layer");
const messageStack = document.querySelector("#message-stack");
const dangerFlash = document.querySelector("#danger-flash");
const mouseControlHint = document.querySelector("#mouse-control-hint");

const CONFIG = {
  roomWidth: 84,
  roomDepth: 88,
  roomCenterZ: -5.5,
  roomBackZ: -49.5,
  stageX: 7.2,
  stageZ: -24.4,
  playerStartX: 3.4,
  playerStartZ: 6.3,
  playerStartYaw: -0.1,
  crowdCount: 112,
  hiddenRoomCrowdCount: 30,
  carrierCount: 8,
  startingLowEnergy: 4,
  goal: 20,
  maxCharges: 4,
  interactDistance: 4.2,
  lowEnergyBaseInterval: 22,
  lowEnergyMinInterval: 15,
  maxLowEnergy: 7,
  playerEyeHeight: 2.50,
  playerBoundsX: 40.5,
  playerMinZ: -47.5,
  playerMaxZ: 36.5,
};

const COLORS = {
  ink: 0x07000b,
  purple: 0x3f0758,
  violet: 0x8014a8,
  pink: 0xff2da6,
  cyan: 0x21f6e6,
  acid: 0xc9ff2e,
  orange: 0xff6230,
  skin: [0x94513f, 0xb96850, 0xd98466, 0xf0aa80, 0xffd0a4],
  clothes: [0x1f1630, 0x45165c, 0x8a155a, 0x134f5a, 0x5f6920, 0x2f244b],
};

const HYPNOTIC = {
  ink: 0x030106,
  fog: 0x07020c,
  wall: 0x100815,
  floorGlow: 0x27142f,
  groove: 0x241529,
  mutedViolet: 0x4b2758,
  mutedCyan: 0x164947,
  mutedPink: 0x5a2145,
  mutedAmber: 0x4a321f,
};

const ZONES = [
  {
    id: "backstage",
    label: "BACKSTAGE",
    xMin: 11.8,
    xMax: 21.4,
    zMin: -12,
    zMax: 8.5,
    color: COLORS.violet,
    speech: "zoneBackstage",
    spawnWeight: 0.7,
    doors: {
      west: [{ center: -4.2, size: 5.4 }],
      east: [{ center: -3.2, size: 4.8 }],
      south: [{ center: 16.7, size: 4.8 }],
    },
  },
  {
    id: "hiddenRoom",
    label: "HIDDEN ROOM",
    xMin: 26.4,
    xMax: 37.6,
    zMin: -39.4,
    zMax: -14.3,
    color: HYPNOTIC.mutedAmber,
    speech: "zoneHidden",
    spawnWeight: 0.55,
    hidden: true,
    doors: {
      east: [{ center: -26.3, size: 2.8 }],
    },
  },
  {
    id: "talkRight",
    label: "SIDE CHAT",
    xMin: 25.2,
    xMax: 37.8,
    zMin: 5.6,
    zMax: 20.7,
    color: COLORS.orange,
    speech: "zoneTalking",
    spawnWeight: 0.85,
    doors: {
      west: [{ center: 13.1, size: 5.4 }],
    },
  },
  {
    id: "vip",
    label: "VIP BOOTH",
    xMin: -3.2,
    xMax: 10.8,
    zMin: -41.2,
    zMax: -33.1,
    color: COLORS.pink,
    speech: "zoneVip",
    spawnWeight: 0.8,
  },
  {
    id: "chill",
    label: "CHILL ROOM",
    xMin: -8.2,
    xMax: 14,
    zMin: 13,
    zMax: 25.7,
    color: 0x8066ff,
    speech: "zoneChill",
    spawnWeight: 1.15,
    doors: {
      north: [{ center: 3.1, size: 5.8 }],
      west: [{ center: 18.8, size: 4.8 }],
      south: [{ center: 2.7, size: 5.4 }],
    },
  },
  {
    id: "bathrooms",
    label: "WC",
    xMin: -24.8,
    xMax: -10.8,
    zMin: -31.4,
    zMax: -10.8,
    color: COLORS.acid,
    speech: "zoneBathrooms",
    spawnWeight: 0.9,
    doors: {
      west: [{ center: -20.9, size: 5.2 }],
      south: [{ center: -17.6, size: 4.6 }],
    },
  },
  {
    id: "talkLeft",
    label: "SIDE CHAT",
    xMin: -25.1,
    xMax: -10.2,
    zMin: -8.4,
    zMax: 7.9,
    color: COLORS.violet,
    speech: "zoneTalking",
    spawnWeight: 0.95,
    doors: {
      west: [{ center: 0.2, size: 5.2 }],
      east: [{ center: 2.2, size: 4.8 }],
      north: [{ center: -17.6, size: 4.4 }],
    },
  },
  {
    id: "smoking",
    label: "SMOKING AREA",
    xMin: -38.1,
    xMax: -31.4,
    zMin: -39.2,
    zMax: 24.2,
    color: COLORS.orange,
    speech: "zoneSmoking",
    spawnWeight: 0.9,
    doors: {
      east: [
        { center: -25.8, size: 5.2 },
        { center: 18.2, size: 5.2 },
      ],
    },
  },
  {
    id: "main",
    label: "MAIN FLOOR",
    xMin: -8.5,
    xMax: 22,
    zMin: -33.2,
    zMax: 8.5,
    color: COLORS.pink,
    speech: "noEnergyNeeded",
    spawnWeight: 9,
  },
];

const CORRIDORS = [
  {
    id: "westVein",
    label: "WEST SPINE",
    xMin: -30.4,
    xMax: -26,
    zMin: -45.6,
    zMax: 35,
    color: COLORS.cyan,
    speech: "noEnergyNeeded",
  },
  {
    id: "topLeftHall",
    label: "TOP HALL",
    xMin: -30.4,
    xMax: -3.2,
    zMin: -45.6,
    zMax: -33.2,
    color: COLORS.violet,
    speech: "noEnergyNeeded",
  },
  {
    id: "topRightHall",
    label: "TOP HALL",
    xMin: 10.8,
    xMax: 25.4,
    zMin: -45.6,
    zMax: -33.2,
    color: COLORS.violet,
    speech: "zoneBackstage",
  },
  {
    id: "leftDogleg",
    label: "LEFT DOGLEG",
    xMin: -30.4,
    xMax: -25.1,
    zMin: -10.2,
    zMax: 10.6,
    color: COLORS.acid,
    speech: "noEnergyNeeded",
  },
  {
    id: "middleAlley",
    label: "MIDDLE ALLEY",
    xMin: -10.2,
    xMax: -8.5,
    zMin: -8.4,
    zMax: 12.5,
    color: COLORS.cyan,
    speech: "noEnergyNeeded",
  },
  {
    id: "centerChoke",
    label: "CENTER CHOKE",
    xMin: -8.5,
    xMax: 25.4,
    zMin: 8.7,
    zMax: 12.5,
    color: COLORS.pink,
    speech: "noEnergyNeeded",
  },
  {
    id: "bottomLoop",
    label: "BOTTOM LOOP",
    xMin: -30.4,
    xMax: 39.4,
    zMin: 26.2,
    zMax: 35,
    color: COLORS.orange,
    speech: "noEnergyNeeded",
  },
  {
    id: "eastVein",
    label: "EAST SPINE",
    xMin: 22.2,
    xMax: 25.4,
    zMin: -45.6,
    zMax: 35,
    color: COLORS.acid,
    speech: "noEnergyNeeded",
  },
  {
    id: "rightMiddle",
    label: "RIGHT MIDDLE",
    xMin: 22.2,
    xMax: 39.4,
    zMin: -13.3,
    zMax: 5.3,
    color: COLORS.cyan,
    speech: "zoneTunnels",
  },
  {
    id: "hiddenTopWrap",
    label: "HIDDEN TOP WRAP",
    xMin: 25.4,
    xMax: 39.4,
    zMin: -45.6,
    zMax: -40.2,
    color: COLORS.violet,
    speech: "zoneTunnels",
  },
  {
    id: "farRightVein",
    label: "FAR RIGHT VEIN",
    xMin: 38.05,
    xMax: 39.4,
    zMin: -45.6,
    zMax: 26.2,
    color: COLORS.acid,
    speech: "zoneTunnels",
  },
];

const DEALER_ZONE_IDS = new Set(["smoking", "bathrooms"]);

const state = {
  started: false,
  running: false,
  locked: false,
  inputFallback: false,
  dragLook: false,
  pointerNoticeShown: false,
  vibe: 78,
  charges: 0,
  revived: 0,
  elapsed: 0,
  lastLowSpawn: 0,
  lastCarrierSpawn: 0,
  beat: 0,
  beatPulse: 0,
  target: null,
  zone: "main",
  keys: {},
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(HYPNOTIC.ink);
scene.fog = new THREE.FogExp2(HYPNOTIC.fog, 0.034);

const camera = new THREE.PerspectiveCamera(63, 16 / 9, 0.08, 92);
camera.position.set(CONFIG.playerStartX, CONFIG.playerEyeHeight, CONFIG.playerStartZ);
camera.rotation.order = "YXZ";
camera.rotation.y = CONFIG.playerStartYaw;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = false;

const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
raycaster.far = 8;
const centerScreen = new THREE.Vector2(0, 0);

const world = new THREE.Group();
scene.add(world);

const animatedLights = [];
const dancers = [];
const targetMeshes = [];
const particles = [];
const pulses = [];
const lasers = [];
const activeSpeechBubbles = [];
const wallColliders = [];
const speechWorldPosition = new THREE.Vector3();
const usedSpeechMessages = new Set();
let speechFallbackCount = 0;
let audio = null;
let dj = null;
let discoCore = null;
let soundcloudWidget = null;
let soundcloudReady = false;
let soundcloudRequested = false;
let soundcloudFallbackTimer = null;
const SYNTH_VOLUME = 0.19;
const RADIO_LABEL = "ROB HANLON";

const SPEECH = {
  needsEnergy: [
    "MATE, I'M FUCKING DYING HERE.",
    "YO, REBOOT MY KNEES OR SOMETHING.",
    "THE BASS STOLE MY LAST HIT POINT.",
    "MY LEGS HAVE FUCKED OFF.",
    "GIMME SOME JUICE, I'M COOKED.",
    "CAN'T EVEN FEEL THE DROP, MATE.",
    "VIBE CHECK? FAILED HARD.",
    "I'VE GOT ONE SHOULDER LEFT. HELP.",
    "TUNE'S FAST. I'M BUFFERING.",
    "WHO PUT MY GROOVE ON MUTE?",
    "MY MOVES ARE ABSOLUTELY KNACKERED.",
    "BRO, I'VE BECOME A CHAIR.",
    "MY HIPS JUST BLUE-SCREENED.",
    "I'M TOO DEAD TO FAKE THIS SHIT.",
    "THAT DROP FULLY MUGGED ME.",
    "MY ENERGY WENT HOME WITHOUT ME.",
    "OI, INSERT ONE VIBE PLEASE.",
    "I'M ABOUT TO PASS OUT SEXILY.",
    "THE PARTY ANIMAL'S HAVING A NAP.",
    "I'VE GOT REMOTE-CONTROL BATTERY ENERGY.",
    "MY SOUL'S STILL AT COAT CHECK.",
    "I'M RAVING ON LOW-POWER MODE.",
    "MY LEFT LEG SAID NAH.",
    "THE BASS IS KICKING MY ARSE.",
    "JUMP-START ME, YOU LEGEND.",
    "MY GROOVE'S GONE MISSING, INNIT.",
    "EVERYTHING BELOW MY WAIST IS OFFLINE.",
    "I'M SO DONE. SORT ME OUT.",
  ],
  receivedEnergy: [
    "OH SHIT, WE'RE FUCKING BACK!",
    "YESSS! MY KNEES WORK AGAIN!",
    "I CAN HEAR COLORS NOW.",
    "RIGHT, LET'S FUCKING HAVE IT.",
    "THE BEAT LOVES ME AGAIN!",
    "THAT FIXED ALL MY BULLSHIT.",
    "I'M BACK ON MY DANCING NONSENSE.",
    "MY SKELETON JUST WENT BOOM.",
    "THIS MUCH VIBE CANNOT BE LEGAL.",
    "ME AND THE FLOOR ARE COOL AGAIN.",
    "MY LEGS JUST CLOCKED BACK IN.",
    "ELBOWS! FUCK, I MISSED THESE.",
    "I'M FASTER THAN MY BAD DECISIONS NOW.",
    "THIS IS MY TUNE NOW. MOVE.",
    "PERSONAL DISCO: FUCKING OPEN.",
    "I COULD DANCE THROUGH A BRICK WALL.",
    "ENERGY'S BACK. DIGNITY'S STILL GONE.",
    "I'M BACK. DO NOT SUPERVISE ME.",
    "MY BLOOD TYPE IS NOW TECHNO.",
    "I COULD OUTDANCE YOU NOW. EASY.",
    "MY ANCESTORS JUST FELT THAT DROP.",
    "I'VE UNLOCKED EXTRA FUCKING KNEES.",
    "THE NIGHT'S ABOUT TO REGRET THIS.",
    "I'M LIKE 90% BASS NOW.",
    "THIS FLOOR ISN'T READY FOR ME.",
    "THESE MOVES ARE FULLY CRIMINAL.",
    "MAXIMUM ELBOW, BABY!",
    "SOMEBODY WARN THE FUCKING CEILING.",
  ],
  gaveEnergy: [
    "HERE. FRESH CHARGE. DON'T BE A DICK.",
    "TAKE IT, MATE. POCKET LIGHTNING.",
    "DON'T WASTE IT ON SOME BORING TWAT.",
    "THIS ONE'S SPICY AS FUCK.",
    "FOUND IT BEHIND A SPEAKER. PROBABLY FINE.",
    "GO MAKE SOMEONE LOSE THEIR SHIT.",
    "FREE-RANGE VIBES, BABY.",
    "KEPT IT WARM FOR YOU. DON'T ASK HOW.",
    "USE IT RESPONSIBLY. LOL, AS IF.",
    "ONE SCOOP OF DODGY MOMENTUM.",
    "DON'T TELL ANYONE I'M THIS NICE.",
    "GIVE IT TO SOMEONE WITH SHIT MOVES.",
    "CONGRATS, YOU OWN A TINY STORM.",
    "PAY ME WITH A FILTHY BASS FACE.",
    "THIS SHOULD FIX SOMEONE'S DEAD-ARSE ELBOWS.",
    "FRESH VIBES. STRAIGHT OFF THE FARM.",
    "WARRANTY ENDS AT THE DROP, MATE.",
    "YEAH YEAH, I READ THE LABEL.",
    "LOCALLY SOURCED, ORGANIC BOLLOCKS.",
    "SHAKE IT FIRST. OR DON'T. WHATEVER.",
    "CHARGED THIS BAD BOY WITH GOSSIP.",
    "40% ENERGY, 60% WHAT THE FUCK.",
    "NICKED THIS FROM THE DJ'S LOST AND FOUND.",
    "DON'T ASK WHY IT'S WARM, BABE.",
    "TASTES LIKE LIME AND BAD DECISIONS.",
    "ONE WHOLE UNIT OF PURE NONSENSE.",
    "IT PASSED, LIKE, ONE SAFETY TEST.",
    "KEEP IT. I DON'T WANT IT BACK.",
  ],
  noEnergyNeeded: [
    "NAH I'M GOOD, JUST WATCHING THE LASERS.",
    "YOU SEEN MY FUCKING SHOE?",
    "I'M FINE. THESE MOVES ARE MEANT TO LOOK SHIT.",
    "THIS DROP OWES ME TWENTY QUID.",
    "CAME FOR ONE TUNE. BEEN HERE ALL NIGHT.",
    "SORRY BABE, I ONLY SPEAK TECHNO.",
    "DON'T NEED ENERGY. NEED WATER AND A WEE.",
    "I'M DANCING LIKE HEALTH INSURANCE IS FAKE.",
    "DON'T CHAT SHIT ABOUT THE OUTFIT.",
    "LOST MY MATES. FOUND THE SUB. FAIR TRADE.",
    "JUST GONNA NOD TILL BREAKFAST, MATE.",
    "I'M NOT LOST. THIS PLACE IS JUST FUCKED.",
    "THE DJ LOOKED AT ME. WE'RE BASICALLY DATING.",
    "NO CLUE WHAT MY ARMS ARE DOING, LEAVE THEM.",
    "SAVING MY GOOD MOVES FOR A LESS SHIT TUNE.",
    "OI, RESPECT THE SHUFFLE.",
    "DOING IMPORTANT DANCE-FLOOR SCIENCE HERE.",
    "THE FIT'S CARRYING ME, HONESTLY.",
    "THAT PILLAR'S BEEN FLIRTING WITH ME ALL NIGHT.",
    "REQUESTED A TUNE. DJ TOLD ME TO PISS OFF.",
    "I'M ON BEAT. JUST NOT THIS BEAT.",
    "YEAH, THIS STUPID FACE IS PART OF THE MOVE.",
    "CAME ALONE. THIS CORNER'S MY MATE NOW.",
    "WAITING FOR THE BASS TO SAY SORRY.",
    "THAT LASER KNOWS TOO MUCH ABOUT ME.",
    "LOOKED FITTER IN THE TOILET MIRROR.",
    "I'M NOT SWEATING, I'M FUCKING GLOWING.",
    "MY STYLE? DON'T MAKE EYE CONTACT.",
    "SHUT UP, I'M IN A MUSIC VIDEO.",
    "BEEN NODDING AT THIS TUNE FOR AGES.",
    "MY MATE SAID TWO MINUTES. LYING BASTARD.",
    "JUST VIBING WITH THE SMOKE MACHINE.",
    "NONE OF MY SIDES ARE MY GOOD SIDE.",
    "I'M COPYING THAT FIT PERSON BEHIND YOU.",
    "PHONE'S DEAD. HAD TO GROW A PERSONALITY.",
    "TOO MUCH BASS. CAN'T DO NUMBERS NOW.",
    "I PAID FOR THE FLOOR. THIS TILE'S MINE.",
    "THE DJ KEEPS PLAYING MY THERAPY TUNES.",
    "I'M DANCING TO THE REMIX IN MY HEAD.",
    "I'M QUALIFIED TO STAND WAY TOO CLOSE TO SPEAKERS.",
    "SOCIAL BATTERY'S DEAD. LEGS DON'T GIVE A SHIT.",
    "DO I LOOK MYSTERIOUS OR JUST LOST?",
    "NOT IGNORING YOU. JUST CAN'T HEAR SHIT.",
    "ME AND THE SMOKE MACHINE HAVE HISTORY.",
    "MY SOFA KICKED ME OUT, SO HERE I AM.",
    "THIS TUNE SOUNDS FUCKING EXPENSIVE.",
    "I'M DANCING OFF A VERY ANNOYING WEEK.",
    "THESE MOVES ARE BASED ON ACTUAL BULLSHIT.",
    "I RUN THIS FLOOR NOW. DON'T CHECK.",
    "SORRY, MY HIPS ARE IN A MEETING.",
    "DIDN'T PLAN TO DANCE. SHIT HAPPENED.",
    "A QUIET RAVE WOULD BE SHIT, WOULDN'T IT?",
    "THE BASS JUST FACTORY-RESET MY BRAIN.",
    "I'M PRACTICING FOR ABSOLUTELY NOTHING.",
    "MY SHOES FUCKING HATE ME.",
    "THAT LASER'S SEEN MY SEARCH HISTORY.",
    "FIRST NIGHT OUT SINCE... LAST NIGHT.",
    "CAME FOR CULTURE. GOT KICK DRUMS.",
    "THIS IS CARDIO AND I DID NOT CONSENT.",
    "I'M SOBER. THE BUILDING'S PISSED.",
    "I THINK I JUST DANCED THROUGH MONDAY.",
    "MY RHYTHM'S NONE OF YOUR BUSINESS.",
    "I'M TRYING TO PULL WITH THIS. BE HONEST.",
    "THE DICKHEAD BEHIND ME STARTED THIS MOVE.",
    "WEARING BLACK SO MY BAD DECISIONS CAN'T SEE ME.",
    "LOST TRACK OF TIME AND MOST OF MY EYEBROWS.",
    "THIS BEAT NEEDS TO CALM THE FUCK DOWN.",
    "I'M HERE REPRESENTING BAD OFFICE DECISIONS.",
    "WAIT, THIS ISN'T BOOK CLUB?",
    "EVERYONE'S FIT UNDER MAGENTA LIGHT.",
    "I'M STAYING TILL MY DECISIONS GET WORSE.",
    "THIS MOVE'S CALLED WHERE ARE MY KEYS.",
    "NOT TIRED. JUST RAVING VERY, VERY SLOWLY.",
    "THE DJ JUST RUINED MY FIVE-YEAR PLAN.",
    "I'M NETWORKING WITH THE FLOOR, PISS OFF.",
    "THIS MIGHT BE RHYTHM. DON'T QUOTE ME.",
    "SHH, THE SPEAKER'S TELLING ME SOMETHING.",
    "CAME TO FIND MYSELF. FOUND A TOILET QUEUE.",
    "BODY SAID YES. FACE SAID WHAT THE FUCK.",
    "I'M BETWEEN PERSONALITIES RIGHT NOW.",
    "NIGHT'S YOUNG. MY BACK'S ABOUT SIXTY.",
    "THIS ARM MOVE IS THE WHOLE PLAN, MATE.",
    "YOU'RE LOVELY BUT I'M TRYING TO LOOK COOL.",
    "GO CHAT TO THEM, THEY LOOK LONELY.",
    "SORRY, I'M BUSY MAKING TERRIBLE CHOICES.",
    "I'D BUY YOU A DRINK BUT I SPENT IT ON ENTRY.",
    "YOU LOOK LIKE YOU KNOW WHERE THE TOILETS ARE.",
    "DON'T STAND THERE, THAT'S MY DANCING SPOT.",
    "MATE, I'M HAVING A MOMENT. FUCK OFF NICELY.",
    "IF YOU CAN HEAR ME, WE'RE TOO CLOSE.",
    "YOUR VIBE'S ALRIGHT. YOUR TIMING'S SHIT.",
    "I'M FLIRTING WITH EVERYONE. DON'T FEEL SPECIAL.",
    "THIS TUNE IS FILTHY. ABSOLUTE FILTH.",
  ],
  zoneChill: [
    "WELCOME TO THE CHILL ROOM. STOP BEING SO LOUD.",
    "I CAME HERE TO SIT AND STILL FAILED.",
    "THIS COUCH HAS SEEN SOME ABSOLUTE NONSENSE.",
    "SHH. I'M PRETENDING I'M HAVING A DEEP THOUGHT.",
    "THE MAIN FLOOR'S TOO MUCH. I'M DELICATE NOW.",
    "I'M HYDRATING EMOTIONALLY, NOT PHYSICALLY.",
    "DON'T ASK ME ANYTHING. I'M REBOOTING.",
    "THIS LAMP UNDERSTANDS ME BETTER THAN PEOPLE.",
    "IF YOU NEED ME, DON'T.",
    "I'M NOT TIRED. I'M CHILLING AGGRESSIVELY.",
  ],
  zoneBathrooms: [
    "BATHROOM QUEUE'S A SPIRITUAL JOURNEY, MATE.",
    "THIS MIRROR'S LYING TO ALL OF US.",
    "I CAME IN HERE AND FORGOT WHY.",
    "SOMEONE'S CRYING IN STALL THREE. CLASSIC.",
    "DON'T TOUCH THE SINK. IT'S GOT HISTORY.",
    "THE LIGHTING IN HERE IS A PERSONAL ATTACK.",
    "I LOOK AMAZING AND ALSO TERRIBLE.",
    "IF YOU FOUND MY FRIEND IN HERE, NO YOU DIDN'T.",
    "THIS IS WHERE CONFIDENCE GOES TO DIE.",
    "I'M HAVING A FULL PLOT TWIST BY THE HAND DRYER.",
  ],
  zoneSmoking: [
    "OUTSIDE BUT NOT REALLY OUTSIDE. PERFECT.",
    "THIS AIR'S MOSTLY SMOKE AND BAD ADVICE.",
    "I CAME OUT FOR FIVE MINUTES IN 2023.",
    "EVERYONE HERE'S EITHER FLIRTING OR COMPLAINING.",
    "THE ASHTRAY'S GOT MORE STORIES THAN ME.",
    "DON'T STAND DOWNWIND, GENIUS.",
    "I'M JUST HERE TO TALK ABSOLUTE RUBBISH.",
    "BEST GOSSIP IN THE WHOLE PLACE, EASY.",
    "MY JACKET SMELLS LIKE DECISIONS.",
    "THIS IS THE OFFICIAL TERRIBLE-IDEA BALCONY.",
  ],
  zoneTalking: [
    "WE'RE HAVING A DEEP CHAT ABOUT ABSOLUTE BULLSHIT.",
    "CAN'T HEAR YOU, SO I'M JUST NODDING SEXILY.",
    "THIS CONVERSATION HAS NO PLOT BUT GREAT ENERGY.",
    "I CAME HERE TO TALK AND IMMEDIATELY FORGOT WORDS.",
    "SAY THAT AGAIN BUT WITH MORE HAND GESTURES.",
    "WE'RE SOLVING LIFE BY THE SPEAKERS. BADLY.",
    "I THINK WE'RE FRIENDS NOW. NO IDEA WHAT YOUR NAME IS.",
    "THIS ISN'T GOSSIP, IT'S COMMUNITY SERVICE.",
    "I'M FLIRTING WITH CONTEXT CLUES.",
    "IF I SAY 'MAD' AGAIN, JUST WALK AWAY.",
  ],
  zoneHidden: [
    "YOU'RE CUTE. DON'T RUIN IT BY TALKING NORMAL.",
    "COME CLOSER, THE BASS IS BEING FLIRTY.",
    "THIS ROOM'S GOT ABSOLUTELY NO CHILL.",
    "I'M TOO HORNY FOR SMALL TALK, MATE.",
    "DON'T STARE UNLESS YOU'RE BRINGING CONFIDENCE.",
    "BODY PAINT'S DRY. SELF-CONTROL ISN'T.",
    "YOU FOUND THE HOT, STUPID CORNER. WELCOME.",
    "IF YOU BLUSH IN HERE, THAT'S YOUR PROBLEM.",
    "THE VIBE IS SWEATY AND VERY POORLY SUPERVISED.",
    "WE'RE ALL BEHAVING. TECHNICALLY.",
    "THIS IS A CUDDLE PIT WITH BAD LIGHTING.",
    "I CAME HERE TO FLIRT AND FORGET MY NAME.",
    "NO POCKETS, NO SHAME, NO EXIT STRATEGY.",
    "STOP LOOKING SO POLITE. IT'S SUSPICIOUS.",
    "YOUR EYE CONTACT'S DOING A LOT RIGHT NOW.",
    "THE ROOM'S TINY. THAT'S NOT AN ACCIDENT.",
    "I'M DANCING LIKE MY DIGNITY OWES ME MONEY.",
    "HOT PEOPLE ONLY. WE'RE MAKING EXCEPTIONS.",
    "THIS ISN'T A QUEUE, WE'RE JUST TOO CLOSE.",
    "THE BODY PAINT'S HOLDING BETTER THAN MY MORALS.",
    "ASK NICELY AND I MIGHT PRETEND I HEARD YOU.",
    "WE'RE KEEPING IT CLASSY. BADLY.",
    "EVERYONE'S FLIRTING WITH EVERYONE. KEEP UP.",
    "THE WALLS ARE SWEATING. SAME, HONESTLY.",
    "YOU SMELL LIKE TROUBLE AND CHEAP SMOKE.",
    "THIS ROOM NEEDS A SAFETY BRIEFING AND A FAN.",
    "I'M NOT LOST, I'M COLLECTING BAD IDEAS.",
    "YOU BROUGHT VIBES? CUTE. HAND THEM OVER.",
    "MY PERSONAL SPACE LEFT HALF AN HOUR AGO.",
    "IF THIS GETS ANY HOTTER, BLAME THE DJ.",
  ],
  zoneBackstage: [
    "YOU'RE NOT MEANT TO BE BACK HERE. NICE.",
    "DON'T TOUCH THAT CABLE UNLESS YOU LIKE DYING.",
    "THE DJ'S BAG IS FULL OF SNACKS AND LIES.",
    "BACKSTAGE IS JUST BOXES WITH CONFIDENCE.",
    "IF SECURITY ASKS, I'VE NEVER SEEN YOU.",
    "THAT FLIGHT CASE COSTS MORE THAN MY RENT.",
    "THIS IS WHERE THE MAGIC LOOKS LIKE ADMIN.",
    "I'M IMPORTANT. NO, I WON'T EXPLAIN.",
    "SOMEONE LOST A USB CALLED FINAL_FINAL_REAL.",
    "THE GREEN ROOM IS PURPLE AND DEEPLY STUPID.",
  ],
  zoneTunnels: [
    "THESE TUNNELS SMELL LIKE BASS AND DAMP REGRET.",
    "I SWEAR THIS HALLWAY MOVED.",
    "YOU HEAR THAT? NO? COOL, WORSE.",
    "THIS IS WHERE THE RAVE KEEPS ITS SECRETS.",
    "I'M NOT LOST. I'M DOING URBAN EXPLORATION BADLY.",
    "THE PIPES ARE ON BEAT. THAT'S NOT NORMAL.",
    "IF THE WALLS START BREATHING, IGNORE IT.",
    "SERVICE TUNNEL? MORE LIKE ANXIETY CORRIDOR.",
    "I CAME HERE TO FIND QUIET. IDIOT MOVE.",
    "SOMETHING DOWN HERE LOVES TECHNO TOO MUCH.",
  ],
  zoneVip: [
    "VIP MEANS VERY IRRITATING PEOPLE, APPARENTLY.",
    "I PAID EXTRA TO STAND SLIGHTLY HIGHER.",
    "THE VIEW'S GREAT. THE CHAT'S WORSE.",
    "DON'T LEAN ON THE ROPE. IT'S LOAD-BEARING EGO.",
    "I'M IMPORTANT FOR THE NEXT TWENTY MINUTES.",
    "THIS TABLE HAS MORE ATTITUDE THAN THE DJ.",
    "BOTTLE SERVICE? I'VE GOT TAP WATER ENERGY.",
    "THE MAIN FLOOR LOOKS BETTER FROM UP HERE.",
    "I'M NOT POSH. I'M TEMPORARILY OVERPRICED.",
    "VIP'S JUST A BOX FOR PEOPLE WHO POINT.",
  ],
  djHype: [
    "OI! LESS TALKING, MORE FUCKING DANCING!",
    "THIS NEXT ONE'S DISGUSTING. TRUST ME.",
    "YOU LOT READY OR JUST PRETENDING?",
    "I CAN SEE YOU MISSING THE BEAT FROM HERE.",
    "DON'T REQUEST SHIT. I'VE GOT A PLAN.",
    "THAT BASS FACE IS TERRIBLE. KEEP IT.",
    "YES MATE! NOW WAKE UP THE PERSON NEXT TO YOU.",
    "THIS MIX IS HELD TOGETHER WITH PURE AUDACITY.",
    "I DIDN'T COME HERE TO PLAY NICE TECHNO.",
    "IF IT SOUNDS WRONG, THAT'S THE GOOD BIT.",
    "HANDS UP, YOU BEAUTIFUL DEGENERATES!",
    "THE NEIGHBORS LOVE THIS. PROBABLY.",
    "I'M ABOUT TO DROP SOMETHING FUCKING RUDE.",
    "NO PHONES. REMEMBER IT BADLY LIKE AN ADULT.",
    "THAT'S IT! MAKE THE FLOOR REGRET EXISTING.",
    "THIS TUNE COST ME TWO FRIENDSHIPS.",
    "I SEE YOU, FRONT LEFT. SORT YOUR SHUFFLE OUT.",
    "DON'T LOOK AT ME, LOOK BUSY.",
    "THE BPM IS FINE. YOUR LEGS ARE SLOW.",
    "I'VE GOT ONE MORE BANGER AND SIX MORE LIES.",
    "IF YOU'RE NOT SWEATING, YOU'RE DOING IT WRONG.",
    "YES, THIS TRANSITION IS SEXY. I KNOW.",
    "I MIXED THIS IN A KITCHEN AT FOUR IN THE MORNING.",
    "SOMEONE SCREAM LIKE THE RENT'S DUE!",
    "THE DROP'S COMING. TRY NOT TO EMBARRASS YOURSELF.",
    "I'M THE DJ. OF COURSE I HAVE NO IDEA WHAT TIME IT IS.",
    "STOP FLIRTING AND LISTEN TO THIS KICK.",
    "THIS CROWD'S ALRIGHT. DON'T LET IT GO TO YOUR HEAD.",
    "TURN AROUND, MATE. THE PARTY'S THAT WAY.",
    "I'M COOKING. YOU'RE ALL THE QUESTIONABLE INGREDIENTS.",
  ],
  djLowVibe: [
    "WHY'S EVERYONE MOVING LIKE IT'S A WORK MEETING?",
    "OI, WAKE THEM UP. I'M NOT PLAYING TO FURNITURE.",
    "THIS FLOOR'S DYING, MATE. GO DO YOUR THING.",
    "I CAN'T MIX A PERSONALITY INTO THIS CROWD.",
    "THE TUNE'S FINE. YOU LOT ARE THE PROBLEM.",
    "SOMEONE FIND THIS ROOM A FUCKING PULSE.",
    "I'M DROPPING BANGERS ON A GROUP OF MANNEQUINS.",
    "LESS STARING AT ME, MORE SAVING THE NIGHT.",
    "THIS ENERGY IS EMBARRASSING. SORT IT OUT.",
    "I'VE SEEN BUS STOPS WITH MORE MOVEMENT.",
    "DON'T ASK FOR A REQUEST. REQUEST SOME ENERGY.",
    "THE SPEAKERS ARE WORKING HARDER THAN ALL OF YOU.",
    "MATE, EVEN THE SMOKE MACHINE LOOKS BORED.",
    "IF THIS FLOOR DIES, I'M BLAMING YOU SPECIFICALLY.",
    "GO HELP THEM BEFORE I START PLAYING HOUSE MUSIC.",
    "I DIDN'T HAUL THESE DECKS HERE FOR THIS SHIT.",
    "THE DROP LANDED AND NOBODY CAUGHT IT.",
    "WHY DOES THIS LOOK LIKE A SAD SUPERMARKET?",
    "I NEED DANCERS, NOT WITNESSES.",
    "THE VIBE'S IN THE TOILET. GO FETCH IT.",
    "I'M ONE DEAD CROWD AWAY FROM GOING HOME.",
    "YOU SEE THE PINK ONES? FUCKING HELP THEM.",
    "THIS ROOM NEEDS CPR AND A BETTER ATTITUDE.",
    "I'M PLAYING FILTH AND GETTING POLITE NODDING.",
    "MOVE, MATE. THE NIGHT'S NOT SAVING ITSELF.",
    "I CAN HEAR THE CROWD YAWNING OVER THE SUB.",
    "DON'T MAKE ME USE THE MIC AGAIN.",
    "EVERYONE'S FADING. DO SOMETHING USEFUL.",
    "THE DANCE FLOOR'S ON LIFE SUPPORT, BABE.",
    "I SWEAR TO GOD, I'LL PLAY THE SAME KICK FOR AN HOUR.",
  ],
  carrierFull: [
    "MATE, YOUR POCKETS ARE ALREADY BUZZING.",
    "USE ONE FIRST, YOU GREEDY BASTARD.",
    "NO ROOM. TOO MUCH POCKET CHAOS.",
    "YOU'RE FULL OF BAD IDEAS ALREADY.",
    "COME BACK WHEN YOU'VE SPENT SOME.",
    "CAN'T FIT MORE SHIT IN THOSE POCKETS.",
    "YOU'RE AT MAXIMUM THUNDER, BABE.",
    "EMPTY A SLOT, INVENTORY NERD.",
    "I'M A DEALER, NOT YOUR FUCKING HANDBAG.",
    "YOUR POCKETS SOUND WELL DODGY.",
    "DELIVER ONE BEFORE IT STARTS PAYING RENT.",
    "YOU'VE GOT ENOUGH JUICE, CALM DOWN.",
    "YOUR POCKETS HAVE HIT THE CHAOS LIMIT.",
    "YOU'RE FULL. EVEN YOUR JACKET'S STRESSED.",
    "NO MORE TILL YOU SHARE, SELFISH.",
    "THAT INVENTORY'S A FIRE HAZARD, MATE.",
    "ONE MORE AND YOUR TROUSERS WILL EXPLODE.",
    "EMPTY YOUR POCKETS, YOU LITTLE HOARDER.",
    "THAT'S ENOUGH VIBE FOR A WHOLE AFTERS.",
    "I'M NOT OVERCLOCKING YOUR PANTS, DICKHEAD.",
  ],
};

function getUniqueSpeechMessage(type) {
  const unused = SPEECH[type].filter((message) => !usedSpeechMessages.has(message));
  if (unused.length > 0) {
    const message = pick(unused);
    usedSpeechMessages.add(message);
    return message;
  }

  speechFallbackCount += 1;
  return `I'M IMPROVISING UNIQUE DIALOGUE NUMBER ${speechFallbackCount}.`;
}

const shared = {
  box: new THREE.BoxGeometry(1, 1, 1),
  head: new THREE.SphereGeometry(0.31, 12, 8),
  jaw: new THREE.SphereGeometry(0.22, 10, 6),
  ear: new THREE.SphereGeometry(0.055, 8, 6),
  palm: new THREE.SphereGeometry(0.085, 8, 5),
  finger: new THREE.CapsuleGeometry(0.017, 0.065, 3, 6),
  foot: new THREE.CapsuleGeometry(0.11, 0.22, 4, 8),
  joint: new THREE.SphereGeometry(0.1, 8, 6),
  nose: new THREE.ConeGeometry(0.038, 0.13, 6),
  eye: new THREE.SphereGeometry(0.048, 8, 5),
  pupil: new THREE.SphereGeometry(0.019, 7, 5),
  mouth: new THREE.BoxGeometry(0.095, 0.014, 0.012),
  brow: new THREE.BoxGeometry(0.09, 0.014, 0.012),
  ring: new THREE.TorusGeometry(0.57, 0.045, 3, 10),
  lowIcon: new THREE.OctahedronGeometry(0.16, 0),
};

const basicMaterial = (color, options = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.86,
    metalness: options.metalness ?? 0,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    flatShading: options.flatShading ?? true,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
  });

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function dimColor(color, factor = 0.34) {
  return new THREE.Color(color).multiplyScalar(factor).getHex();
}

function getZoneAt(x, z) {
  return (
    CORRIDORS.find(
      (zone) =>
        x >= zone.xMin &&
        x <= zone.xMax &&
        z >= zone.zMin &&
        z <= zone.zMax,
    ) ??
    ZONES.find(
      (zone) =>
        x >= zone.xMin &&
        x <= zone.xMax &&
        z >= zone.zMin &&
        z <= zone.zMax,
    ) ?? ZONES.find((zone) => zone.id === "main")
  );
}

function getDancerSpeechType(dancer) {
  const zone = getZoneAt(dancer.group.position.x, dancer.group.position.z);
  dancer.zoneId = zone.id;
  return zone.speech;
}

function pickSpawnZone() {
  const totalWeight = ZONES.reduce((sum, zone) => sum + zone.spawnWeight, 0);
  let cursor = Math.random() * totalWeight;
  for (const zone of ZONES) {
    cursor -= zone.spawnWeight;
    if (cursor <= 0) return zone;
  }
  return ZONES[ZONES.length - 1];
}

function addWallSegment(x, z, width, depth, material, height = 3.4) {
  if (width <= 0 || depth <= 0) return;
  const wall = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  wall.position.set(x, height / 2, z);
  world.add(wall);
  wallColliders.push({
    xMin: x - width / 2,
    xMax: x + width / 2,
    zMin: z - depth / 2,
    zMax: z + depth / 2,
  });
  return wall;
}

function addVerticalWall(x, zMin, zMax, material, openingCenter = null, openingSize = 0) {
  const thickness = 0.32;
  if (openingCenter === null) {
    addWallSegment(x, (zMin + zMax) / 2, thickness, zMax - zMin, material);
    return;
  }

  const openingStart = openingCenter - openingSize / 2;
  const openingEnd = openingCenter + openingSize / 2;
  addWallSegment(x, (zMin + openingStart) / 2, thickness, openingStart - zMin, material);
  addWallSegment(x, (openingEnd + zMax) / 2, thickness, zMax - openingEnd, material);
}

function addHorizontalWall(z, xMin, xMax, material, openingCenter = null, openingSize = 0) {
  const thickness = 0.32;
  if (openingCenter === null) {
    addWallSegment((xMin + xMax) / 2, z, xMax - xMin, thickness, material);
    return;
  }

  const openingStart = openingCenter - openingSize / 2;
  const openingEnd = openingCenter + openingSize / 2;
  addWallSegment((xMin + openingStart) / 2, z, openingStart - xMin, thickness, material);
  addWallSegment((openingEnd + xMax) / 2, z, xMax - openingEnd, thickness, material);
}

function addVerticalWallWithOpenings(x, zMin, zMax, material, openings = []) {
  let cursor = zMin;
  const sorted = openings
    .map(({ center, size }) => ({
      start: Math.max(zMin, center - size / 2),
      end: Math.min(zMax, center + size / 2),
    }))
    .filter((opening) => opening.end > opening.start)
    .sort((a, b) => a.start - b.start);

  sorted.forEach((opening) => {
    addWallSegment(x, (cursor + opening.start) / 2, 0.32, opening.start - cursor, material);
    cursor = Math.max(cursor, opening.end);
  });
  addWallSegment(x, (cursor + zMax) / 2, 0.32, zMax - cursor, material);
}

function addHorizontalWallWithOpenings(z, xMin, xMax, material, openings = []) {
  let cursor = xMin;
  const sorted = openings
    .map(({ center, size }) => ({
      start: Math.max(xMin, center - size / 2),
      end: Math.min(xMax, center + size / 2),
    }))
    .filter((opening) => opening.end > opening.start)
    .sort((a, b) => a.start - b.start);

  sorted.forEach((opening) => {
    addWallSegment((cursor + opening.start) / 2, z, opening.start - cursor, 0.32, material);
    cursor = Math.max(cursor, opening.end);
  });
  addWallSegment((cursor + xMax) / 2, z, xMax - cursor, 0.32, material);
}

function resolveWallCollisions(position, radius = 0.42) {
  for (let pass = 0; pass < 2; pass += 1) {
    for (const wall of wallColliders) {
      if (
        position.x < wall.xMin - radius ||
        position.x > wall.xMax + radius ||
        position.z < wall.zMin - radius ||
        position.z > wall.zMax + radius
      ) {
        continue;
      }

      const pushLeft = position.x - (wall.xMin - radius);
      const pushRight = wall.xMax + radius - position.x;
      const pushBack = position.z - (wall.zMin - radius);
      const pushForward = wall.zMax + radius - position.z;
      const minPush = Math.min(pushLeft, pushRight, pushBack, pushForward);

      if (minPush === pushLeft) position.x = wall.xMin - radius;
      else if (minPush === pushRight) position.x = wall.xMax + radius;
      else if (minPush === pushBack) position.z = wall.zMin - radius;
      else position.z = wall.zMax + radius;
    }
  }
}

function isBlockedByWall(x, z, radius = 0.5) {
  return wallColliders.some(
    (wall) =>
      x >= wall.xMin - radius &&
      x <= wall.xMax + radius &&
      z >= wall.zMin - radius &&
      z <= wall.zMax + radius,
  );
}

function createTextPanel(text, color, width = 4.2, height = 0.75) {
  const canvasTexture = document.createElement("canvas");
  canvasTexture.width = 512;
  canvasTexture.height = 128;
  const context = canvasTexture.getContext("2d");
  context.fillStyle = "rgba(8, 0, 14, 0.82)";
  context.fillRect(0, 0, canvasTexture.width, canvasTexture.height);
  context.strokeStyle = "#120019";
  context.lineWidth = 16;
  context.strokeRect(8, 8, canvasTexture.width - 16, canvasTexture.height - 16);
  context.fillStyle = `#${color.toString(16).padStart(6, "0")}`;
  context.font = "700 46px Courier New, monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvasTexture.width / 2, canvasTexture.height / 2 + 3);

  const texture = new THREE.CanvasTexture(canvasTexture);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
    }),
  );
}

function addZoneSign(zone) {
  const centerX = (zone.xMin + zone.xMax) / 2;
  const centerZ = (zone.zMin + zone.zMax) / 2;
  const sign = createTextPanel(zone.label, dimColor(zone.color, 0.58));
  sign.position.y = 3.1;

  if (zone.xMax < -20) {
    sign.position.set(zone.xMax + 0.16, 3.1, centerZ);
    sign.rotation.y = Math.PI / 2;
  } else if (zone.xMin > 20) {
    sign.position.set(zone.xMin - 0.16, 3.1, centerZ);
    sign.rotation.y = -Math.PI / 2;
  } else {
    sign.position.set(centerX, 3.1, zone.zMax - 0.18);
  }

  world.add(sign);
}

function addZoneBorder(zone) {
  const width = zone.xMax - zone.xMin;
  const depth = zone.zMax - zone.zMin;
  const centerX = (zone.xMin + zone.xMax) / 2;
  const centerZ = (zone.zMin + zone.zMax) / 2;
  const zoneColor = dimColor(zone.color, zone.id === "main" ? 0.3 : 0.38);
  const material = basicMaterial(zoneColor, {
    emissive: zoneColor,
    emissiveIntensity: zone.id === "main" ? 0.12 : 0.2,
  });
  const floorMaterial = basicMaterial(zoneColor, {
    emissive: zoneColor,
    emissiveIntensity: 0.04,
    transparent: true,
    opacity: zone.id === "main" ? 0.035 : 0.055,
    side: THREE.DoubleSide,
  });

  const floorPatch = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), floorMaterial);
  floorPatch.rotation.x = -Math.PI / 2;
  floorPatch.position.set(centerX, 0.018, centerZ);
  world.add(floorPatch);

  const edgeThickness = zone.id === "main" ? 0.06 : 0.11;
  const frontBack = new THREE.BoxGeometry(width, 0.07, edgeThickness);
  const leftRight = new THREE.BoxGeometry(edgeThickness, 0.07, depth);
  [
    [frontBack, centerX, zone.zMin],
    [frontBack, centerX, zone.zMax],
    [leftRight, zone.xMin, centerZ],
    [leftRight, zone.xMax, centerZ],
  ].forEach(([geometry, x, z]) => {
    const edge = new THREE.Mesh(geometry, material);
    edge.position.set(x, 0.08, z);
    world.add(edge);
  });
}

function addZoneWalls(zone) {
  if (zone.id === "main" || zone.id === "vip") return;

  const wallMaterial = basicMaterial(0x14091d, {
    metalness: 0.18,
    roughness: 0.72,
    emissive: dimColor(zone.color, 0.2),
    emissiveIntensity: 0.025,
  });
  const trimColor = dimColor(zone.color, 0.42);
  const trimMaterial = basicMaterial(trimColor, {
    emissive: trimColor,
    emissiveIntensity: 0.24,
  });
  const centerX = (zone.xMin + zone.xMax) / 2;
  const centerZ = (zone.zMin + zone.zMax) / 2;
  const doors = zone.doors ?? {};

  addHorizontalWallWithOpenings(zone.zMin, zone.xMin, zone.xMax, wallMaterial, doors.north ?? []);
  addHorizontalWallWithOpenings(zone.zMax, zone.xMin, zone.xMax, wallMaterial, doors.south ?? []);
  addVerticalWallWithOpenings(zone.xMin, zone.zMin, zone.zMax, wallMaterial, doors.west ?? []);
  addVerticalWallWithOpenings(zone.xMax, zone.zMin, zone.zMax, wallMaterial, doors.east ?? []);

  const trimHeight = 3.45;
  [
    [centerX, zone.zMin, zone.xMax - zone.xMin, 0.06],
    [centerX, zone.zMax, zone.xMax - zone.xMin, 0.06],
    [zone.xMin, centerZ, 0.06, zone.zMax - zone.zMin],
    [zone.xMax, centerZ, 0.06, zone.zMax - zone.zMin],
  ].forEach(([x, z, width, depth]) => {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, depth), trimMaterial);
    trim.position.set(x, trimHeight, z);
    world.add(trim);
  });
}

function addPsychoCorridorFloor(corridor) {
  const width = corridor.xMax - corridor.xMin;
  const depth = corridor.zMax - corridor.zMin;
  const centerX = (corridor.xMin + corridor.xMax) / 2;
  const centerZ = (corridor.zMin + corridor.zMax) / 2;
  const vertical = depth >= width;
  const corridorColor = dimColor(corridor.color, 0.28);
  const floorMaterial = basicMaterial(corridorColor, {
    emissive: corridorColor,
    emissiveIntensity: 0.05,
    transparent: true,
    opacity: 0.06,
    side: THREE.DoubleSide,
  });
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), floorMaterial);
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(centerX, 0.026, centerZ);
  world.add(strip);

  const grooveMaterial = basicMaterial(HYPNOTIC.groove, {
    emissive: HYPNOTIC.floorGlow,
    emissiveIntensity: 0.05,
    transparent: true,
    opacity: 0.42,
  });
  const groove = new THREE.Mesh(
    new THREE.BoxGeometry(vertical ? 0.08 : width * 0.86, 0.026, vertical ? depth * 0.86 : 0.08),
    grooveMaterial,
  );
  groove.position.set(centerX, 0.066, centerZ);
  world.add(groove);
}

function createMapCorridorWalls() {
  const wallMaterial = basicMaterial(0x120819, {
    metalness: 0.22,
    roughness: 0.7,
    emissive: 0x301036,
    emissiveIntensity: 0.08,
  });
  const blockerMaterial = basicMaterial(0x170920, {
    metalness: 0.2,
    roughness: 0.66,
  });

  addHorizontalWall(CONFIG.playerMinZ - 0.1, -CONFIG.playerBoundsX, CONFIG.playerBoundsX, wallMaterial);
  addHorizontalWall(CONFIG.playerMaxZ + 0.1, -CONFIG.playerBoundsX, CONFIG.playerBoundsX, wallMaterial);
  addVerticalWall(-CONFIG.playerBoundsX - 0.1, CONFIG.playerMinZ, CONFIG.playerMaxZ, wallMaterial);
  addVerticalWall(CONFIG.playerBoundsX + 0.1, CONFIG.playerMinZ, CONFIG.playerMaxZ, wallMaterial);

  addVerticalWallWithOpenings(-30.7, -41.2, 31.8, wallMaterial, [
    { center: -25.8, size: 5.4 },
    { center: 18.2, size: 5.4 },
    { center: 30.1, size: 5.2 },
  ]);
  addVerticalWallWithOpenings(-25.8, -41.2, 31.8, wallMaterial, [
    { center: -37.2, size: 8.2 },
    { center: -20.9, size: 5.6 },
    { center: 0.2, size: 5.5 },
    { center: 29.8, size: 5.4 },
  ]);
  addHorizontalWallWithOpenings(-33.2, -30.4, -3.2, wallMaterial, [
    { center: -5.8, size: 5.2 },
  ]);
  addHorizontalWallWithOpenings(-33.2, 10.8, 25.4, wallMaterial, [
    { center: 16.8, size: 7.2 },
  ]);
  addVerticalWallWithOpenings(22.2, -41.2, 31.8, wallMaterial, [
    { center: -36.8, size: 8.6 },
    { center: -24.8, size: 8.2 },
    { center: -3.2, size: 5.8 },
    { center: 10.5, size: 5.2 },
    { center: 29.8, size: 5.4 },
  ]);
  addVerticalWallWithOpenings(25.5, -41.2, 31.8, wallMaterial, [
    { center: -36.8, size: 8.6 },
    { center: -3.9, size: 5.6 },
    { center: 13.1, size: 5.7 },
    { center: 29.8, size: 5.4 },
  ]);
  addHorizontalWallWithOpenings(8.7, -8.5, 22, wallMaterial, [
    { center: -2.4, size: 5.4 },
    { center: 17, size: 5 },
  ]);
  addHorizontalWallWithOpenings(26.1, -30.4, 39.4, wallMaterial, [
    { center: -27.7, size: 5.2 },
    { center: 2.7, size: 5.8 },
    { center: 23.8, size: 5.2 },
  ]);

  const blockers = [
    { x: -28.3, z: -31.6, width: 0.34, depth: 5.2, color: COLORS.violet },
    { x: -28.2, z: 11.8, width: 0.34, depth: 4.8, color: COLORS.orange },
    { x: -17.2, z: 9.55, width: 4.8, depth: 0.34, color: COLORS.acid },
    { x: -0.8, z: 10.55, width: 5.2, depth: 0.34, color: COLORS.cyan },
    { x: 23.9, z: -18.1, width: 0.34, depth: 6.2, color: COLORS.pink },
    { x: 23.8, z: 4.9, width: 0.34, depth: 4.2, color: COLORS.acid },
    { x: 31.7, z: -4.1, width: 5.6, depth: 0.34, color: COLORS.cyan },
    { x: 30.8, z: 25.95, width: 6.2, depth: 0.34, color: COLORS.orange },
    { x: 4.9, z: -33.15, width: 0.34, depth: 3.1, color: COLORS.pink },
    { x: 17.8, z: -33.15, width: 0.34, depth: 3.1, color: COLORS.violet },
  ];

  blockers.forEach((blocker) => {
    const wall = addWallSegment(
      blocker.x,
      blocker.z,
      blocker.width,
      blocker.depth,
      blockerMaterial,
      2.35,
    );
    wall.rotation.y = Math.sin(blocker.x + blocker.z) * 0.04;
  });
}

function createSealedServiceVoids() {
  const voidMaterial = basicMaterial(0x08050d, {
    metalness: 0.16,
    roughness: 0.9,
    emissive: 0x24102f,
    emissiveIntensity: 0.05,
  });
  const blocks = [
    { x: -35.6, z: -43.4, width: 9.1, depth: 4.2, label: "sealed smoke intake" },
    { x: -35.7, z: 30.1, width: 9.1, depth: 9.5, label: "sealed loading bite" },
    { x: -18.1, z: 17.4, width: 14.1, depth: 13.2, label: "left concrete island" },
    { x: 18.5, z: 19.4, width: 7.1, depth: 12.8, label: "center service block" },
    { x: 32.2, z: -46.75, width: 12.8, depth: 0.9, label: "right ceiling drop" },
    { x: 40.18, z: -3.5, width: 0.42, depth: 17.1, label: "right cracked edge" },
    { x: 40.18, z: 28.8, width: 0.42, depth: 8.9, label: "right lower bite" },
    { x: 3.4, z: 36.1, width: 19.6, depth: 0.75, label: "front sub wall" },
  ];

  blocks.forEach((block) => {
    const mass = addWallSegment(block.x, block.z, block.width, block.depth, voidMaterial, 3.65);
    mass.userData.label = block.label;
  });
}

function createCorridorLandmarks() {
  const markerMaterial = basicMaterial(0x19101f, {
    emissive: HYPNOTIC.floorGlow,
    emissiveIntensity: 0.04,
    transparent: true,
    opacity: 0.62,
  });

  [
    { x: -31.05, z: -25.8, vertical: true },
    { x: -25.95, z: -20.9, vertical: true },
    { x: -25.95, z: 0.2, vertical: true },
    { x: -7.95, z: 2.2, vertical: true },
    { x: 2.7, z: 26.05, vertical: false },
    { x: 22.05, z: -24.8, vertical: true },
    { x: 37.9, z: -26.3, vertical: true },
    { x: 25.65, z: 13.1, vertical: true },
  ].forEach((gate) => {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(gate.vertical ? 0.08 : 2.8, 0.035, gate.vertical ? 2.8 : 0.08),
      markerMaterial,
    );
    marker.position.set(gate.x, 0.082, gate.z);
    world.add(marker);
  });
}

function createPsychoCorridors() {
  CORRIDORS.forEach(addPsychoCorridorFloor);

  const ringMaterial = basicMaterial(HYPNOTIC.floorGlow, {
    emissive: HYPNOTIC.floorGlow,
    emissiveIntensity: 0.05,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
  });
  [4.5, 8.5, 12.5, 16.5].forEach((radius, index) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.026, 4, 72), ringMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(CONFIG.stageX - 3.2, 0.05 + index * 0.002, CONFIG.stageZ + 15.8);
    world.add(ring);
  });
}

function addZoneProps(zone) {
  const centerX = (zone.xMin + zone.xMax) / 2;
  const centerZ = (zone.zMin + zone.zMax) / 2;
  const dark = basicMaterial(0x100915, { metalness: 0.12 });
  const accentColor = dimColor(zone.color, 0.42);
  const accent = basicMaterial(accentColor, {
    emissive: accentColor,
    emissiveIntensity: 0.16,
  });

  if (zone.id === "chill") {
    for (const z of [zone.zMin + 4, zone.zMax - 4]) {
      const couch = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.48, 1.35), dark);
      couch.position.set(centerX, 0.35, z);
      world.add(couch);
      const back = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.05, 0.22), dark);
      back.position.set(centerX, 0.9, z - 0.65);
      world.add(back);
    }
    const table = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.22, 1.5), accent);
    table.position.set(centerX, 0.36, centerZ);
    world.add(table);
  } else if (zone.id === "bathrooms") {
    for (let i = 0; i < 4; i += 1) {
      const stall = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 2.1), dark);
      stall.position.set(zone.xMax - 1.4, 1.12, zone.zMin + 2.2 + i * 3.35);
      world.add(stall);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 1.4), accent);
      door.position.set(zone.xMax - 2.35, 1.05, stall.position.z);
      world.add(door);
    }
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.1, 5.8), accent);
    mirror.position.set(zone.xMin + 0.28, 1.8, centerZ);
    world.add(mirror);
  } else if (zone.id === "smoking") {
    for (let i = 0; i < 5; i += 1) {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 8), dark);
      barrel.position.set(rand(zone.xMin + 2, zone.xMax - 2), 0.45, rand(zone.zMin + 2, zone.zMax - 2));
      world.add(barrel);
      const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.08, 8), accent);
      glow.position.copy(barrel.position);
      glow.position.y = 0.94;
      world.add(glow);
    }
  } else if (zone.id === "backstage") {
    for (let i = 0; i < 8; i += 1) {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(rand(1.2, 2.5), rand(0.7, 1.5), rand(1, 2)),
        i % 2 ? dark : accent,
      );
      crate.position.set(rand(zone.xMin + 1, zone.xMax - 1), crate.geometry.parameters.height / 2, rand(zone.zMin + 1, zone.zMax - 1));
      crate.rotation.y = rand(-0.4, 0.4);
      world.add(crate);
    }
  } else if (zone.id === "talkLeft" || zone.id === "talkRight") {
    for (let i = 0; i < 4; i += 1) {
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.56, 0.55, 8), dark);
      table.position.set(
        rand(zone.xMin + 2, zone.xMax - 2),
        0.46,
        rand(zone.zMin + 2, zone.zMax - 2),
      );
      world.add(table);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.035, 4, 12), accent);
      halo.rotation.x = Math.PI / 2;
      halo.position.set(table.position.x, 0.79, table.position.z);
      world.add(halo);
    }

    for (const z of [zone.zMin + 1.4, zone.zMax - 1.4]) {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(zone.xMax - zone.xMin - 3.8, 0.36, 0.72), dark);
      bench.position.set(centerX, 0.32, z);
      world.add(bench);
    }
  } else if (zone.id === "hiddenRoom") {
    for (const x of [zone.xMin + 0.42, zone.xMax - 0.42]) {
      const mirror = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 2.8, zone.zMax - zone.zMin - 5),
        accent,
      );
      mirror.position.set(x, 1.85, centerZ);
      world.add(mirror);
    }

    for (let i = 0; i < 7; i += 1) {
      const curtain = new THREE.Mesh(
        new THREE.BoxGeometry(rand(0.08, 0.18), rand(1.4, 2.9), rand(1.8, 3.6)),
        i % 2 ? dark : accent,
      );
      curtain.position.set(
        rand(zone.xMin + 2.2, zone.xMax - 2.2),
        curtain.geometry.parameters.height / 2,
        rand(zone.zMin + 2, zone.zMax - 2),
      );
      curtain.rotation.y = rand(-0.7, 0.7);
      world.add(curtain);
    }

    const secretMarker = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.08, 0.22),
      basicMaterial(HYPNOTIC.mutedAmber, {
        emissive: HYPNOTIC.mutedAmber,
        emissiveIntensity: 0.12,
        transparent: true,
        opacity: 0.34,
      }),
    );
    secretMarker.position.set(zone.xMax + 0.08, 1.65, -26.3);
    world.add(secretMarker);
  } else if (zone.id === "tunnels") {
    for (let z = zone.zMin + 2; z < zone.zMax; z += 4.2) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 9.2, 8), accent);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(centerX, 2.55, z);
      world.add(pipe);
      const arch = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.1, 3.2), dark);
      arch.position.set(zone.xMin + 0.4, 1.55, z);
      world.add(arch);
    }
  } else if (zone.id === "vip") {
    const zoneWidth = zone.xMax - zone.xMin;
    const zoneDepth = zone.zMax - zone.zMin;
    const platform = new THREE.Mesh(new THREE.BoxGeometry(zoneWidth * 0.78, 0.45, zoneDepth * 0.68), dark);
    platform.position.set(centerX, 0.24, centerZ);
    world.add(platform);
    for (const z of [zone.zMin + 1.6, zone.zMax - 1.6]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(zoneWidth * 0.78, 0.12, 0.12), accent);
      rail.position.set(centerX, 1.15, z);
      world.add(rail);
    }
    for (const x of [zone.xMin + 2.2, zone.xMax - 2.2]) {
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.75, 0.72, 8), accent);
      table.position.set(x, 0.8, centerZ);
      world.add(table);
    }
  }
}

function createZoneAreas() {
  createPsychoCorridors();
  ZONES.forEach((zone) => {
    addZoneBorder(zone);
    if (zone.id !== "main") {
      addZoneWalls(zone);
      if (!zone.hidden) addZoneSign(zone);
      addZoneProps(zone);
    }
  });
  createMapCorridorWalls();
  createSealedServiceVoids();
  createCorridorLandmarks();
}

function createRoom() {
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x07050a,
    roughness: 0.86,
    metalness: 0.25,
    flatShading: true,
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.roomWidth, CONFIG.roomDepth, 24, 30),
    floorMaterial,
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = CONFIG.roomCenterZ;
  world.add(floor);

  const grid = new THREE.GridHelper(90, 90, HYPNOTIC.mutedViolet, 0x130a18);
  grid.position.y = 0.012;
  grid.position.z = CONFIG.roomCenterZ;
  grid.material.opacity = 0.12;
  grid.material.transparent = true;
  world.add(grid);

  const wallMaterial = basicMaterial(HYPNOTIC.wall);
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.roomWidth, 12, 12, 3),
    wallMaterial,
  );
  backWall.position.set(0, 6, CONFIG.roomBackZ);
  world.add(backWall);

  [-CONFIG.roomWidth / 2, CONFIG.roomWidth / 2].forEach((x, side) => {
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(CONFIG.roomDepth, 12, 12, 3),
      wallMaterial,
    );
    wall.rotation.y = side === 0 ? Math.PI / 2 : -Math.PI / 2;
    wall.position.set(x, 6, CONFIG.roomCenterZ);
    world.add(wall);
  });

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.roomWidth, CONFIG.roomDepth, 16, 22),
    basicMaterial(0x0b0610, { side: THREE.DoubleSide }),
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 11, CONFIG.roomCenterZ);
  world.add(ceiling);

  createZoneAreas();
  createPillars();
  createStage();
  createCeilingRig();
  createPosters();
  createSpeakers(CONFIG.stageX - 10.5, CONFIG.stageZ);
  createSpeakers(CONFIG.stageX + 10.5, CONFIG.stageZ);

  scene.add(new THREE.HemisphereLight(0x20102e, 0x030106, 0.9));

  const stageLight = new THREE.PointLight(HYPNOTIC.mutedPink, 8, 27, 1.8);
  stageLight.position.set(CONFIG.stageX, 7, CONFIG.stageZ + 3);
  scene.add(stageLight);
  animatedLights.push({ light: stageLight, phase: 0, speed: 0.78 });

  const cyanLight = new THREE.PointLight(HYPNOTIC.mutedCyan, 4.5, 18, 1.9);
  cyanLight.position.set(-16, 3.5, -8);
  scene.add(cyanLight);
  animatedLights.push({ light: cyanLight, phase: 2.2, speed: 0.48 });

  const acidLight = new THREE.PointLight(HYPNOTIC.mutedAmber, 3.8, 16, 2);
  acidLight.position.set(16, 3.2, 10);
  scene.add(acidLight);
  animatedLights.push({ light: acidLight, phase: 4.1, speed: 0.52 });

  const hiddenRoom = ZONES.find((zone) => zone.id === "hiddenRoom");
  if (hiddenRoom) {
    const hiddenLight = new THREE.PointLight(0xffb083, 5.2, 17, 1.85);
    hiddenLight.position.set(
      (hiddenRoom.xMin + hiddenRoom.xMax) / 2,
      4.4,
      (hiddenRoom.zMin + hiddenRoom.zMax) / 2,
    );
    scene.add(hiddenLight);
    animatedLights.push({ light: hiddenLight, phase: 1.7, speed: 0.32 });
  }
}

function createPillars() {
  const pillarMaterial = basicMaterial(0x26122c);
  const stripeMaterial = basicMaterial(HYPNOTIC.mutedCyan, {
    emissive: HYPNOTIC.mutedCyan,
    emissiveIntensity: 0.22,
  });

  for (const x of [-28, -17.5, 17.5, 28]) {
    for (const z of [-35, -23, -11, 1, 13, 25]) {
      const pillar = new THREE.Group();
      const core = new THREE.Mesh(new THREE.BoxGeometry(1.1, 11, 1.1), pillarMaterial);
      core.position.y = 5.5;
      pillar.add(core);

      for (let y = 1; y < 11; y += 2.4) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.11, 1.18), stripeMaterial);
        stripe.position.y = y;
        pillar.add(stripe);
      }
      pillar.position.set(x, 0, z);
      world.add(pillar);
    }
  }
}

function createStage() {
  const stageX = CONFIG.stageX;
  const stage = new THREE.Mesh(
    new THREE.BoxGeometry(22, 1.2, 5.4, 10, 1, 3),
    basicMaterial(0x180c20, { metalness: 0.3 }),
  );
  stage.position.set(stageX, 0.58, CONFIG.stageZ);
  world.add(stage);

  const stageEdge = new THREE.Mesh(
    new THREE.BoxGeometry(22.3, 0.22, 0.28),
    basicMaterial(HYPNOTIC.mutedPink, {
      emissive: HYPNOTIC.mutedPink,
      emissiveIntensity: 0.62,
    }),
  );
  stageEdge.position.set(stageX, 1.15, CONFIG.stageZ + 2.72);
  world.add(stageEdge);

  const booth = new THREE.Mesh(
    new THREE.BoxGeometry(7.3, 1.45, 1.7),
    basicMaterial(0x24112e, { metalness: 0.35 }),
  );
  booth.position.set(stageX, 2.05, CONFIG.stageZ);
  world.add(booth);

  const boothPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 0.85, 8, 2),
    basicMaterial(0x2b1732, {
      emissive: HYPNOTIC.mutedPink,
      emissiveIntensity: 0.14,
      side: THREE.DoubleSide,
    }),
  );
  boothPanel.position.set(stageX, 2.08, CONFIG.stageZ + 0.87);
  world.add(boothPanel);

  const logo = createPixelSign("909", HYPNOTIC.mutedAmber);
  logo.position.set(stageX, 2.12, CONFIG.stageZ + 0.98);
  logo.scale.setScalar(0.72);
  world.add(logo);

  dj = createDancer(stageX, CONFIG.stageZ - 0.2, true);
  dj.group.position.y = 1.2;
  dj.baseY = 1.2;
  dj.phase = 1.4;
  world.add(dj.group);
}

function createPixelSign(text, color) {
  const group = new THREE.Group();
  const patterns = {
    "0": ["111", "101", "101", "101", "111"],
    "9": ["111", "101", "111", "001", "111"],
  };
  const material = basicMaterial(color, { emissive: color, emissiveIntensity: 0.62 });
  [...text].forEach((char, charIndex) => {
    patterns[char].forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === "1") {
          const pixel = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.08), material);
          pixel.position.set(charIndex * 0.7 + x * 0.18 - 1.01, (4 - y) * 0.18 - 0.36, 0);
          group.add(pixel);
        }
      });
    });
  });
  return group;
}

function createSpeakers(x, z) {
  const stack = new THREE.Group();
  const cabinetMaterial = basicMaterial(0x08070b);
  const coneMaterial = basicMaterial(0x2d1a35, {
    emissive: HYPNOTIC.mutedPink,
    emissiveIntensity: 0.08,
  });

  for (let i = 0; i < 2; i += 1) {
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.5, 1.6), cabinetMaterial);
    cabinet.position.y = i * 2.55 + 1.3;
    stack.add(cabinet);

    for (const y of [-0.6, 0.55]) {
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.72, 0.16, 8), coneMaterial);
      cone.rotation.x = Math.PI / 2;
      cone.position.set(0, cabinet.position.y + y, 0.84);
      cone.userData.baseScale = 1;
      pulses.push(cone);
      stack.add(cone);
    }
  }
  stack.position.set(x, 0, z);
  world.add(stack);
}

function createCeilingRig() {
  const trussMaterial = basicMaterial(0x241829, { metalness: 0.7 });
  for (let z = -38; z <= 28; z += 7.5) {
    const truss = new THREE.Mesh(new THREE.BoxGeometry(40, 0.16, 0.16), trussMaterial);
    truss.position.set(0, 9.7, z);
    world.add(truss);

    for (const x of [-16, -8, 0, 8, 16]) {
      const fixture = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.31, 0.55, 6),
        basicMaterial(0x0c0910, { metalness: 0.55 }),
      );
      fixture.position.set(x, 9.35, z);
      world.add(fixture);
    }
  }

  discoCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.8, 1),
    basicMaterial(0xb9aec8, {
      metalness: 0.92,
      roughness: 0.22,
      emissive: 0x7b6ca2,
      emissiveIntensity: 0.34,
    }),
  );
  discoCore.position.set(0, 8.4, -7);
  world.add(discoCore);

  const discoLight = new THREE.PointLight(0xcab9ff, 2.9, 18, 2);
  discoLight.position.copy(discoCore.position);
  scene.add(discoLight);
  animatedLights.push({ light: discoLight, phase: 3.4, speed: 0.62 });

  const laserColors = [HYPNOTIC.mutedPink, HYPNOTIC.mutedCyan, HYPNOTIC.mutedViolet];
  for (let i = 0; i < 8; i += 1) {
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.085, 22, 4, 1, true),
      new THREE.MeshBasicMaterial({
        color: laserColors[i % laserColors.length],
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    beam.geometry.translate(0, -11, 0);
    beam.position.copy(discoCore.position);
    beam.rotation.order = "YXZ";
    beam.rotation.z = rand(-1.15, 1.15);
    beam.rotation.y = (i / 8) * Math.PI * 2;
    beam.userData = { phase: rand(0, Math.PI * 2), speed: rand(0.06, 0.18) };
    lasers.push(beam);
    world.add(beam);
  }
}

function createPosters() {
  const materialA = basicMaterial(0x1b1022, {
    emissive: HYPNOTIC.mutedPink,
    emissiveIntensity: 0.05,
    side: THREE.DoubleSide,
  });
  const materialB = basicMaterial(0x0b2024, {
    emissive: HYPNOTIC.mutedCyan,
    emissiveIntensity: 0.04,
    side: THREE.DoubleSide,
  });

  for (const side of [-1, 1]) {
    for (let z = -34; z <= 28; z += 10.5) {
      const poster = new THREE.Group();
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.2), z % 2 ? materialA : materialB);
      poster.add(panel);

      const symbol = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.14, 3, 8),
        basicMaterial(z % 2 ? HYPNOTIC.mutedAmber : HYPNOTIC.mutedViolet, {
          emissive: z % 2 ? HYPNOTIC.mutedAmber : HYPNOTIC.mutedViolet,
          emissiveIntensity: 0.16,
        }),
      );
      symbol.position.z = 0.03;
      symbol.rotation.z = rand(0, Math.PI);
      poster.add(symbol);
      poster.position.set(side * (CONFIG.roomWidth / 2 - 0.13), 3.3, z);
      poster.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      world.add(poster);
    }
  }
}

function createDancer(x, z, isDJ = false, options = {}) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const hiddenNude = Boolean(options.hiddenNude) && !isDJ;
  const bentDance = hiddenNude && Boolean(options.bentDance);
  const skin = hiddenNude
    ? pick([0xd98466, 0xe59872, 0xf0aa80, 0xf2b88e, 0xffc29a, 0xffd0a4])
    : pick(COLORS.skin);
  const bodyColor = isDJ
    ? 0x17111e
    : hiddenNude
      ? skin
    : pick([0x39313f, 0x4a3b50, 0x655063, 0x315963, 0x675a42, 0x733c5b, 0x35606d]);
  const lowerColor = isDJ
    ? 0x0b0910
    : hiddenNude
      ? skin
    : pick([0x1c1a22, 0x29243b, 0x39303e, 0x24444a, 0x4e3548, 0x753354]);
  const accent = isDJ
    ? COLORS.acid
    : hiddenNude
      ? pick([HYPNOTIC.mutedViolet, HYPNOTIC.mutedCyan, HYPNOTIC.mutedAmber, 0x5d405f])
      : pick([0xb54a80, 0x36a7a0, 0xa3b85b, 0xc56b4e, 0x8066a8]);
  const hairColor = pick([0x21191f, 0x342423, 0x52362c, 0x714834, 0x9a6a48, 0x4b2851]);
  const outfit = isDJ
    ? "openJacket"
    : hiddenNude
      ? "bodyPaint"
    : pick(["fitted", "tank", "mesh", "crop", "halter", "openJacket"]);
  const lowerStyle = isDJ
    ? "pants"
    : hiddenNude
      ? "bare"
    : pick(["shorts", "mini", "fitted", "boots", "pants", "jeans"]);
  const hairStyle = isDJ
    ? "fade"
    : pick(["fade", "short", "bob", "ponytail", "long", "waves", "braids"]);
  const danceStyle = isDJ
    ? "dj"
    : pick(["hipSway", "bodyRoll", "pose", "handsUp", "groove", "stomp"]);
  const heightScale = rand(0.9, 1.1);
  const build = rand(0.92, 1.08);
  const shoulderWidth = rand(0.36, 0.47) * build;
  const hipWidth = rand(0.27, 0.36) * (2 - build * 0.65);
  const glossy = ["halter", "fitted"].includes(outfit);
  const bodyMaterial = basicMaterial(bodyColor, {
    emissive: hiddenNude ? skin : 0x000000,
    emissiveIntensity: hiddenNude ? 0.12 : 0,
    metalness: hiddenNude ? 0.01 : glossy ? 0.18 : 0.02,
    roughness: hiddenNude ? 0.66 : glossy ? 0.5 : 0.78,
    flatShading: false,
  });
  const lowerMaterial = basicMaterial(lowerColor, {
    emissive: hiddenNude ? skin : 0x000000,
    emissiveIntensity: hiddenNude ? 0.12 : 0,
    metalness: hiddenNude ? 0.01 : lowerStyle === "boots" ? 0.24 : 0.02,
    roughness: hiddenNude ? 0.68 : lowerStyle === "boots" ? 0.42 : 0.8,
    flatShading: false,
  });
  const accentMaterial = basicMaterial(accent, {
    emissive: accent,
    emissiveIntensity: hiddenNude ? 0.18 : 0.08,
    metalness: 0.12,
    roughness: 0.52,
    flatShading: false,
  });
  const skinMaterial = basicMaterial(skin, {
    emissive: skin,
    emissiveIntensity: hiddenNude ? 0.12 : 0.025,
    roughness: 0.72,
    flatShading: false,
  });
  const sheerMaterial = basicMaterial(bodyColor, {
    transparent: true,
    opacity: 0.56,
    roughness: 0.58,
    flatShading: false,
    side: THREE.DoubleSide,
  });
  const hairMaterial = basicMaterial(hairColor, {
    roughness: 0.72,
    flatShading: false,
  });
  const shoeMaterial = basicMaterial(hiddenNude ? skin : pick([0x060509, 0xe0d7d8, 0x44213a, 0x172f31]), {
    metalness: hiddenNude ? 0.02 : 0.18,
    roughness: hiddenNude ? 0.76 : 0.48,
    flatShading: false,
  });
  const faceMaterial = basicMaterial(0x24151b, { flatShading: false });
  const lipMaterial = basicMaterial(pick([0x6e3540, 0x8b4851, 0x563238]), {
    roughness: 0.65,
    flatShading: false,
  });
  const eyeWhiteMaterial = basicMaterial(0xf7e8e0, {
    emissive: 0x6b5550,
    emissiveIntensity: 0.02,
    roughness: 0.52,
    flatShading: false,
  });
  const darkFashionMaterial = basicMaterial(0x28222e, {
    metalness: 0.1,
    roughness: 0.68,
    flatShading: false,
  });
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  const pelvis = new THREE.Mesh(
    new THREE.CylinderGeometry(hipWidth * 0.82, hipWidth, 0.34, 10),
    lowerMaterial,
  );
  pelvis.scale.z = 0.66;
  pelvis.position.y = 1.22;
  bodyRoot.add(pelvis);

  const torsoHeight = outfit === "crop" ? 0.68 : 0.82;
  const torsoMaterial = bodyMaterial;
  const torsoProfile = [
    new THREE.Vector2(hipWidth * 0.9, -torsoHeight * 0.5),
    new THREE.Vector2(hipWidth * 0.76, -torsoHeight * 0.2),
    new THREE.Vector2(shoulderWidth * 0.72, torsoHeight * 0.16),
    new THREE.Vector2(shoulderWidth, torsoHeight * 0.5),
  ];
  const torso = new THREE.Mesh(
    new THREE.LatheGeometry(torsoProfile, 12),
    torsoMaterial,
  );
  torso.scale.z = 0.62;
  torso.position.y = 1.77;
  bodyRoot.add(torso);

  const shoulderCap = new THREE.Mesh(
    new THREE.CylinderGeometry(shoulderWidth * 0.98, shoulderWidth * 0.92, 0.055, 12),
    torsoMaterial,
  );
  shoulderCap.scale.z = 0.62;
  shoulderCap.position.y = 2.165;
  bodyRoot.add(shoulderCap);

  const waistCap = new THREE.Mesh(
    new THREE.CylinderGeometry(hipWidth * 0.78, hipWidth * 0.84, 0.05, 12),
    torsoMaterial,
  );
  waistCap.scale.z = 0.62;
  waistCap.position.y = 1.37;
  bodyRoot.add(waistCap);

  if (outfit === "openJacket") {
    const lapelMaterial = basicMaterial(
      pick([0x372345, 0x151922, 0x4a183b, bodyColor]),
      { metalness: 0.08, roughness: 0.68, flatShading: false },
    );
    for (const side of [-1, 1]) {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.035), lapelMaterial);
      lapel.position.set(side * 0.2, 1.82, 0.275);
      lapel.rotation.z = side * 0.27;
      bodyRoot.add(lapel);
    }
  }

  if (outfit === "crop") {
    const midriff = new THREE.Mesh(
      new THREE.CylinderGeometry(hipWidth * 0.78, hipWidth * 0.84, 0.22, 10),
      skinMaterial,
    );
    midriff.scale.z = 0.64;
    midriff.position.y = 1.34;
    bodyRoot.add(midriff);
  }

  addFashionDetails(
    bodyRoot,
    outfit,
    shoulderWidth,
    hipWidth,
    bodyMaterial,
    accentMaterial,
  );

  if (lowerStyle === "mini") {
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(hipWidth * 0.92, hipWidth * 1.18, 0.38, 10),
      lowerMaterial,
    );
    skirt.scale.z = 0.68;
    skirt.position.y = 1.12;
    bodyRoot.add(skirt);
  }

  const hasAccent = hiddenNude ? false : Math.random() < 0.32 || isDJ;
  const stripe = new THREE.Mesh(
    new THREE.TorusGeometry(hipWidth * 0.92, 0.028, 5, 12),
    accentMaterial,
  );
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = outfit === "crop" ? 1.47 : 1.39;
  stripe.visible = hasAccent;
  bodyRoot.add(stripe);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.22, 10), skinMaterial);
  neck.position.y = 2.29;
  bodyRoot.add(neck);

  for (const side of [-1, 1]) {
    const collarbone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.016, shoulderWidth * 0.62, 6),
      skinMaterial,
    );
    collarbone.position.set(side * shoulderWidth * 0.28, 2.18, 0.205);
    collarbone.rotation.z = Math.PI / 2 + side * -0.12;
    bodyRoot.add(collarbone);
  }

  if (!hiddenNude && (Math.random() < 0.24 || isDJ)) {
    const choker = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.015, 5, 12), accentMaterial);
    choker.rotation.x = Math.PI / 2;
    choker.position.y = 2.34;
    bodyRoot.add(choker);
  }

  const headBaseY = 2.62;
  const headRig = new THREE.Group();
  headRig.position.y = headBaseY;
  headRig.scale.setScalar(rand(0.76, 0.82));
  bodyRoot.add(headRig);

  const head = new THREE.Mesh(shared.head, skinMaterial);
  head.scale.set(rand(0.92, 1.02), rand(1.04, 1.13), rand(0.9, 0.98));
  headRig.add(head);

  const jaw = new THREE.Mesh(shared.jaw, skinMaterial);
  jaw.scale.set(rand(0.76, 0.9), 0.66, 0.78);
  jaw.position.set(0, -0.2, 0.005);
  headRig.add(jaw);

  if (Math.random() < 0.24 && !isDJ) {
    const stubbleMaterial = basicMaterial(hairColor, {
      transparent: true,
      opacity: 0.22,
      roughness: 0.9,
      flatShading: false,
    });
    const stubble = new THREE.Mesh(shared.jaw, stubbleMaterial);
    stubble.scale.copy(jaw.scale).multiplyScalar(1.012);
    stubble.position.copy(jaw.position);
    stubble.position.z += 0.006;
    headRig.add(stubble);
  }

  const nose = new THREE.Mesh(shared.nose, skinMaterial);
  nose.rotation.x = Math.PI / 2;
  nose.scale.setScalar(0.78);
  nose.position.set(0, -0.005, 0.304);
  headRig.add(nose);

  const noseTip = new THREE.Mesh(shared.ear, skinMaterial);
  noseTip.scale.set(0.45, 0.34, 0.38);
  noseTip.position.set(0, -0.045, 0.324);
  headRig.add(noseTip);

  const faceEyes = [];
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(shared.ear, skinMaterial);
    ear.scale.set(0.66, 1, 0.55);
    ear.position.set(side * 0.303, 0, -0.012);
    headRig.add(ear);

    const eye = new THREE.Mesh(shared.eye, eyeWhiteMaterial);
    eye.scale.set(1, 0.62, 0.45);
    eye.userData.openScaleY = eye.scale.y;
    eye.position.set(side * 0.1, 0.07, 0.298);
    headRig.add(eye);
    faceEyes.push(eye);

    const pupil = new THREE.Mesh(shared.pupil, faceMaterial);
    pupil.scale.set(0.82, 1, 0.55);
    pupil.userData.openScaleY = pupil.scale.y;
    pupil.position.set(side * 0.1, 0.07, 0.323);
    headRig.add(pupil);
    faceEyes.push(pupil);

    const brow = new THREE.Mesh(shared.brow, faceMaterial);
    brow.position.set(side * 0.1, 0.142, 0.307);
    brow.rotation.z = side * rand(-0.055, 0.075);
    headRig.add(brow);
  }

  const mouth = new THREE.Mesh(shared.mouth, lipMaterial);
  mouth.position.set(0, -0.123, 0.292);
  mouth.rotation.z = rand(-0.035, 0.035);
  headRig.add(mouth);

  const cheekMaterial = basicMaterial(skin, {
    emissive: skin,
    emissiveIntensity: 0.01,
    roughness: 0.76,
    transparent: true,
    opacity: 0.42,
    flatShading: false,
  });
  for (const side of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 5), cheekMaterial);
    cheek.scale.set(1, 0.45, 0.18);
    cheek.position.set(side * 0.165, -0.045, 0.286);
    headRig.add(cheek);
  }

  const hair = createHair(hairStyle, hairMaterial, 0);
  hair.userData.sway = ["bob", "ponytail", "long", "waves", "braids"].includes(
    hairStyle,
  )
    ? 1
    : 0.2;
  headRig.add(hair);

  if (Math.random() < 0.22 && !isDJ && !hiddenNude) {
    for (const side of [-1, 1]) {
      const earring = new THREE.Mesh(
        new THREE.TorusGeometry(0.058, 0.009, 4, 10),
        accentMaterial,
      );
      earring.position.set(side * 0.31, -0.03, 0);
      earring.rotation.y = Math.PI / 2;
      headRig.add(earring);
    }
  }

  if (!hiddenNude && (Math.random() < 0.18 || isDJ)) {
    const glasses = new THREE.Group();
    const lensMaterial = basicMaterial(isDJ ? COLORS.acid : pick([COLORS.pink, COLORS.cyan, 0x30254a]), {
      emissive: isDJ ? COLORS.acid : 0x000000,
      emissiveIntensity: isDJ ? 0.7 : 0,
    });
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.065, 0.018), lensMaterial);
      lens.position.set(side * 0.085, 0.075, 0.326);
      glasses.add(lens);
    }
    headRig.add(glasses);
  }

  const sleeveless = !["openJacket", "mesh"].includes(outfit);
  const upperArmMaterial = sleeveless ? skinMaterial : bodyMaterial;
  const leftArm = createArm(upperArmMaterial, skinMaterial, heightScale);
  leftArm.pivot.position.set(-shoulderWidth * 0.93, 2.08, 0);
  bodyRoot.add(leftArm.pivot);

  const rightArm = createArm(upperArmMaterial, skinMaterial, heightScale);
  rightArm.pivot.position.set(shoulderWidth * 0.93, 2.08, 0);
  bodyRoot.add(rightArm.pivot);

  addArmAccessories(leftArm, accentMaterial, !hiddenNude && Math.random() < 0.18);
  addArmAccessories(rightArm, accentMaterial, !hiddenNude && Math.random() < 0.18);

  const shorts = lowerStyle === "shorts" || lowerStyle === "mini";
  const platforms = lowerStyle === "boots" || lowerStyle === "mini";
  const leftLeg = createLeg(
    lowerMaterial,
    skinMaterial,
    shoeMaterial,
    shorts,
    heightScale,
    platforms,
  );
  leftLeg.pivot.position.set(-hipWidth * 0.48, 1.16, 0);
  bodyRoot.add(leftLeg.pivot);

  const rightLeg = createLeg(
    lowerMaterial,
    skinMaterial,
    shoeMaterial,
    shorts,
    heightScale,
    platforms,
  );
  rightLeg.pivot.position.set(hipWidth * 0.48, 1.16, 0);
  bodyRoot.add(rightLeg.pivot);

  addLowerBodyDetails(
    bodyRoot,
    lowerStyle,
    hipWidth,
    lowerMaterial,
    darkFashionMaterial,
  );

  const personScale = 0.82;
  group.scale.set(personScale, personScale * heightScale, personScale);

  const ringMaterial = basicMaterial(COLORS.cyan, {
    emissive: COLORS.cyan,
    emissiveIntensity: 2,
    transparent: true,
    opacity: 0.9,
  });
  const carrierRing = new THREE.Mesh(shared.ring, ringMaterial);
  carrierRing.rotation.x = Math.PI / 2;
  carrierRing.position.y = 0.09;
  carrierRing.visible = false;
  group.add(carrierRing);

  const lowIconMaterial = basicMaterial(COLORS.pink, {
    emissive: COLORS.pink,
    emissiveIntensity: 2,
  });
  const lowIcon = new THREE.Mesh(shared.lowIcon, lowIconMaterial);
  lowIcon.position.y = 3.35;
  lowIcon.visible = false;
  group.add(lowIcon);

  const hitbox = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.78, 1.65, 2, 5),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
  );
  hitbox.position.y = 1.65;
  group.add(hitbox);

  const dancer = {
    group,
    bodyRoot,
    torso,
    pelvis,
    head: headRig,
    hair,
    faceEyes,
    headBaseY,
    stripe,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    carrierRing,
    lowIcon,
    hitbox,
    isDJ,
    state: "normal",
    phase: rand(0, Math.PI * 2),
    motionPhase: rand(0, Math.PI * 2),
    blinkPhase: Math.random(),
    hasAccent,
    posture: rand(-0.025, 0.045),
    handedness: Math.random() < 0.5 ? -1 : 1,
    speed: rand(0.78, 1.12),
    intensity: rand(0.68, 1.05),
    boostUntil: 0,
    boostVisualActive: false,
    closeCrowd: hiddenNude,
    bentDance,
    bendDepth: bentDance ? rand(0.44, 0.58) : 0,
    clusterAnchor: hiddenNude ? new THREE.Vector3(x, 0, z) : null,
    dealerAnchor: null,
    danceStyle,
    baseY: group.position.y,
    name: isDJ ? "DJ VOLTAGE" : generateName(),
    drift: new THREE.Vector2(rand(-1, 1), rand(-1, 1)).normalize(),
    driftTimer: rand(2, 7),
    color: accent,
    zoneId: getZoneAt(x, z).id,
    speechBubble: null,
  };

  hitbox.userData.dancer = dancer;
  targetMeshes.push(hitbox);
  return dancer;
}

function addFashionDetails(
  root,
  outfit,
  shoulderWidth,
  hipWidth,
  bodyMaterial,
  accentMaterial,
) {
  if (outfit === "crop") {
    for (const side of [-1, 1]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.42, 0.025), bodyMaterial);
      strap.position.set(side * shoulderWidth * 0.52, 2.12, 0.24);
      strap.rotation.z = side * 0.16;
      root.add(strap);
    }
    const hem = new THREE.Mesh(
      new THREE.TorusGeometry(hipWidth * 0.83, 0.012, 5, 14),
      bodyMaterial,
    );
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 1.45;
    root.add(hem);
  } else if (outfit === "tank") {
    for (const side of [-1, 1]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.5, 0.035), bodyMaterial);
      strap.position.set(side * shoulderWidth * 0.5, 2.05, 0.22);
      strap.rotation.z = side * 0.12;
      root.add(strap);
    }
  } else if (outfit === "mesh") {
    const neckline = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.012, 5, 14, Math.PI),
      accentMaterial,
    );
    neckline.position.set(0, 2.12, 0.245);
    neckline.rotation.z = Math.PI;
    root.add(neckline);
  } else if (outfit === "halter") {
    for (const side of [-1, 1]) {
      const neckStrap = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.48, 0.022),
        bodyMaterial,
      );
      neckStrap.position.set(side * 0.095, 2.08, 0.235);
      neckStrap.rotation.z = side * 0.22;
      root.add(neckStrap);
    }
  } else if (outfit === "fitted") {
    for (const side of [-1, 1]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.58, 0.014), accentMaterial);
      seam.position.set(side * hipWidth * 0.7, 1.72, 0.255);
      seam.rotation.z = side * -0.08;
      root.add(seam);
    }
  } else if (outfit === "openJacket") {
    for (const side of [-1, 1]) {
      const jacketPanel = new THREE.Mesh(
        new THREE.BoxGeometry(shoulderWidth * 0.48, 0.72, 0.12),
        bodyMaterial,
      );
      jacketPanel.position.set(side * shoulderWidth * 0.62, 1.78, 0.12);
      jacketPanel.rotation.z = side * 0.08;
      root.add(jacketPanel);
    }
  } else if (outfit === "bodyPaint") {
    [
      [-0.13, 1.98, 0.26, 0.16, 0.018, -0.22],
      [0.16, 1.82, 0.265, 0.2, 0.018, 0.18],
      [-0.04, 1.61, 0.27, 0.13, 0.016, 0.42],
      [0.12, 1.36, 0.245, 0.14, 0.016, -0.35],
      [-0.16, 1.22, 0.235, 0.12, 0.014, 0.2],
    ].forEach(([x, y, z, width, height, rotation]) => {
      const mark = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.012), accentMaterial);
      mark.position.set(x, y, z);
      mark.rotation.z = rotation;
      root.add(mark);
    });
  }
}

function addArmAccessories(arm, material, visible) {
  if (!visible) return;
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.012, 5, 10), material);
  band.rotation.x = Math.PI / 2;
  band.position.y = -0.19;
  arm.pivot.add(band);
}

function addLowerBodyDetails(root, style, hipWidth, material, darkMaterial) {
  if (style === "jeans" || style === "pants" || style === "fitted") {
    const waistband = new THREE.Mesh(
      new THREE.TorusGeometry(hipWidth * 0.94, 0.018, 5, 14),
      darkMaterial,
    );
    waistband.rotation.x = Math.PI / 2;
    waistband.position.y = 1.37;
    root.add(waistband);

    const fly = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.22, 0.012), darkMaterial);
    fly.position.set(0, 1.22, 0.225);
    root.add(fly);

    if (style === "jeans") {
      for (const side of [-1, 1]) {
        const pocket = new THREE.Mesh(
          new THREE.BoxGeometry(hipWidth * 0.4, 0.12, 0.012),
          darkMaterial,
        );
        pocket.position.set(side * hipWidth * 0.52, 1.25, 0.222);
        pocket.rotation.z = side * -0.12;
        root.add(pocket);
      }
    }
  } else if (style === "shorts") {
    for (const side of [-1, 1]) {
      const cuff = new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.012, 5, 12),
        material,
      );
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(side * hipWidth * 0.48, 0.91, 0);
      root.add(cuff);
    }
  } else if (style === "mini") {
    const hem = new THREE.Mesh(
      new THREE.TorusGeometry(hipWidth * 1.1, 0.014, 5, 14),
      darkMaterial,
    );
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.94;
    root.add(hem);
  }
}

function createHair(style, material, headY) {
  const hair = new THREE.Group();
  const capLength = style === "fade" ? Math.PI * 0.26 : Math.PI * 0.34;
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(
      0.326,
      14,
      8,
      0,
      Math.PI * 2,
      0,
      capLength,
    ),
    material,
  );
  cap.scale.set(1.015, 1, 1.02);
  cap.position.y = headY + 0.01;
  hair.add(cap);

  const addStrand = (
    x,
    y,
    z,
    length,
    width = 0.045,
    tilt = 0,
    lean = 0,
  ) => {
    const strand = new THREE.Mesh(
      new THREE.CapsuleGeometry(width, length, 4, 8),
      material,
    );
    strand.position.set(x, y, z);
    strand.rotation.x = lean;
    strand.rotation.z = tilt;
    hair.add(strand);
  };

  if (style === "short") {
    for (let i = -2; i <= 2; i += 1) {
      addStrand(
        i * 0.065,
        headY + 0.285 - Math.abs(i) * 0.012,
        0.015,
        0.075,
        0.025,
        i * -0.06,
        -0.12,
      );
    }
  } else if (style === "bob") {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i += 1) {
        addStrand(
          side * (0.245 + i * 0.018),
          headY - 0.02 - i * 0.04,
          -0.055,
          0.28,
          0.043,
          side * 0.045,
        );
      }
    }
  } else if (style === "ponytail") {
    const tie = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), material);
    tie.position.set(0, headY + 0.08, -0.31);
    hair.add(tie);
    for (let i = 0; i < 4; i += 1) {
      addStrand(
        Math.sin(i * 1.7) * 0.025,
        headY - 0.03 - i * 0.115,
        -0.325,
        0.14,
        0.05,
        Math.sin(i) * 0.06,
      );
    }
  } else if (style === "long" || style === "waves") {
    for (let i = 0; i < 6; i += 1) {
      const x = -0.235 + i * 0.094;
      const wave = style === "waves" ? Math.sin(i * 1.8) * 0.035 : 0;
      addStrand(
        x + wave,
        headY - 0.19,
        -0.235,
        0.55 + (i % 2) * 0.06,
        0.044,
        wave * 0.65,
      );
    }
  } else if (style === "braids") {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i += 1) {
        addStrand(
          side * 0.235,
          headY - 0.04 - i * 0.11,
          -0.08,
          0.12,
          0.027,
          side * 0.035,
        );
      }
    }
  }
  return hair;
}

function createArm(upperMaterial, skinMaterial, heightScale) {
  const pivot = new THREE.Group();
  const upperLength = 0.44 / Math.sqrt(heightScale);
  const lowerLength = 0.43 / Math.sqrt(heightScale);
  const shoulder = new THREE.Mesh(shared.joint, upperMaterial);
  shoulder.scale.set(1.02, 0.92, 1.02);
  pivot.add(shoulder);

  const upper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.088, upperLength, 10),
    upperMaterial,
  );
  upper.position.y = -upperLength * 0.5;
  pivot.add(upper);

  const elbow = new THREE.Group();
  elbow.position.y = -upperLength;
  pivot.add(elbow);

  const joint = new THREE.Mesh(shared.joint, skinMaterial);
  joint.scale.setScalar(0.82);
  elbow.add(joint);

  const lower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.068, lowerLength, 10),
    skinMaterial,
  );
  lower.position.y = -lowerLength * 0.5;
  elbow.add(lower);

  const hand = new THREE.Group();
  hand.position.y = -lowerLength - 0.07;
  hand.rotation.x = -0.08;
  const palm = new THREE.Mesh(shared.palm, skinMaterial);
  palm.scale.set(0.68, 1.05, 0.42);
  hand.add(palm);
  for (let i = 0; i < 4; i += 1) {
    const finger = new THREE.Mesh(shared.finger, skinMaterial);
    finger.scale.setScalar(0.76 + i * 0.035);
    finger.position.set(-0.045 + i * 0.03, -0.105, 0.005);
    hand.add(finger);
  }
  const thumb = new THREE.Mesh(shared.finger, skinMaterial);
  thumb.scale.setScalar(0.72);
  thumb.position.set(0.073, -0.025, 0.005);
  thumb.rotation.z = -0.8;
  hand.add(thumb);
  elbow.add(hand);
  return { pivot, elbow, shoulder, upper, lower, hand };
}

function createLeg(
  clothingMaterial,
  skinMaterial,
  shoeMaterial,
  shorts,
  heightScale,
  platforms,
) {
  const pivot = new THREE.Group();
  const upperLength = 0.56 / Math.sqrt(heightScale);
  const lowerLength = 0.56 / Math.sqrt(heightScale);
  const upper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.128, upperLength, 10),
    clothingMaterial,
  );
  upper.position.y = -upperLength * 0.5;
  pivot.add(upper);

  const knee = new THREE.Group();
  knee.position.y = -upperLength;
  pivot.add(knee);

  const joint = new THREE.Mesh(shared.joint, shorts ? skinMaterial : clothingMaterial);
  joint.scale.setScalar(0.95);
  knee.add(joint);

  const lower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.098, lowerLength, 10),
    shorts ? skinMaterial : clothingMaterial,
  );
  lower.position.y = -lowerLength * 0.5;
  knee.add(lower);

  const shoe = new THREE.Group();
  shoe.position.set(0, -lowerLength - (platforms ? 0.08 : 0.055), 0.15);
  const foot = new THREE.Mesh(shared.foot, shoeMaterial);
  foot.rotation.x = Math.PI / 2;
  foot.scale.set(platforms ? 1.22 : 1, platforms ? 1.25 : 1, platforms ? 1.14 : 1);
  shoe.add(foot);

  const sole = new THREE.Mesh(
    new THREE.BoxGeometry(platforms ? 0.28 : 0.23, platforms ? 0.1 : 0.055, 0.43),
    shoeMaterial,
  );
  sole.position.set(0, -0.09, 0.08);
  shoe.add(sole);
  knee.add(shoe);
  return { pivot, knee, upper, lower, shoe };
}

function generateName() {
  const first = ["NEON", "STATIC", "LASER", "ACID", "ECHO", "VOID", "PIXEL", "NIGHT", "BASS", "TURBO"];
  const second = ["KID", "GHOST", "SAINT", "RIDER", "WAVE", "ZERO", "DREAM", "SIGNAL", "ANGEL", "UNIT"];
  return `${pick(first)} ${pick(second)}`;
}

function sampleHiddenRoomSpot(zone, index) {
  const centerX = (zone.xMin + zone.xMax) / 2;
  const centerZ = (zone.zMin + zone.zMax) / 2;
  const clusters = [
    { x: centerX - 1.1, z: centerZ - 3.2, radius: 1.55 },
    { x: centerX + 1.15, z: centerZ - 1.15, radius: 1.45 },
    { x: centerX - 0.35, z: centerZ + 1.25, radius: 1.35 },
    { x: centerX + 1.95, z: centerZ + 3.1, radius: 1.25 },
  ];
  const cluster = clusters[index % clusters.length];
  const angle = rand(0, Math.PI * 2);
  const radius = Math.sqrt(Math.random()) * cluster.radius;

  return {
    x: THREE.MathUtils.clamp(
      cluster.x + Math.cos(angle) * radius + rand(-0.22, 0.22),
      zone.xMin + 1.15,
      zone.xMax - 1.15,
    ),
    z: THREE.MathUtils.clamp(
      cluster.z + Math.sin(angle) * radius + rand(-0.22, 0.22),
      zone.zMin + 1.15,
      zone.zMax - 1.15,
    ),
  };
}

function getCrowdSpacing(zoneId) {
  if (zoneId === "hiddenRoom") return 0.58;
  if (zoneId === "main") return 1.08;
  return 1.65;
}

function isDealerZoneId(zoneId) {
  return DEALER_ZONE_IDS.has(zoneId);
}

function getDancerZoneId(dancer) {
  return getZoneAt(dancer.group.position.x, dancer.group.position.z).id;
}

function isDealerCandidate(dancer) {
  return (
    !dancer.isDJ &&
    dancer.state === "normal" &&
    dancer.boostUntil <= state.elapsed &&
    isDealerZoneId(getDancerZoneId(dancer))
  );
}

function assignDealerCarriers(count = CONFIG.carrierCount) {
  shuffle(dancers.filter(isDealerCandidate))
    .slice(0, count)
    .forEach((dancer) => setDancerState(dancer, "carrier"));
}

function populateCrowd() {
  const occupied = [];
  const hiddenRoom = ZONES.find((zone) => zone.id === "hiddenRoom");
  let hiddenRoomSpawns = 0;
  for (let i = 0; i < CONFIG.crowdCount; i += 1) {
    let x;
    let z;
    let tries = 0;
    let spawnZone;
    let hiddenSpawn = false;
    do {
      spawnZone = hiddenRoom && i < CONFIG.hiddenRoomCrowdCount ? hiddenRoom : pickSpawnZone();
      hiddenSpawn = spawnZone.id === "hiddenRoom";
      if (hiddenSpawn) {
        ({ x, z } = sampleHiddenRoomSpot(spawnZone, i + tries));
      } else {
        x = rand(spawnZone.xMin + 1.2, spawnZone.xMax - 1.2);
        z = rand(spawnZone.zMin + 1.2, spawnZone.zMax - 1.2);
      }
      tries += 1;
    } while (
      tries < (hiddenSpawn ? 90 : 40) &&
      (isBlockedByWall(x, z, hiddenSpawn ? 0.42 : 0.82) ||
        occupied.some((spot) => Math.hypot(spot.x - x, spot.z - z) < getCrowdSpacing(spawnZone.id)) ||
        Math.hypot(camera.position.x - x, camera.position.z - z) < (hiddenSpawn ? 1.1 : 3.3))
    );
    occupied.push({ x, z });
    const hiddenBent = hiddenSpawn && hiddenRoomSpawns % 2 === 0;
    if (hiddenSpawn) hiddenRoomSpawns += 1;
    const dancer = createDancer(x, z, false, {
      hiddenNude: spawnZone.id === "hiddenRoom",
      bentDance: hiddenBent,
    });
    dancer.zoneId = getZoneAt(x, z).id;
    dancer.group.rotation.y = rand(0, Math.PI * 2);
    dancers.push(dancer);
    world.add(dancer.group);
  }

  assignDealerCarriers();
  shuffle(dancers.filter((dancer) => dancer.state === "normal"))
    .slice(0, CONFIG.startingLowEnergy)
    .forEach((dancer) => setDancerState(dancer, "low"));
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function setDancerState(dancer, nextState) {
  if (nextState !== "normal") {
    dancer.boostUntil = 0;
    dancer.boostVisualActive = false;
  }
  dancer.state = nextState;
  dancer.dealerAnchor =
    nextState === "carrier"
      ? new THREE.Vector3(dancer.group.position.x, 0, dancer.group.position.z)
      : null;
  dancer.carrierRing.visible = false;
  dancer.lowIcon.visible = nextState === "low";
  dancer.stripe.visible = nextState === "low" ? true : dancer.hasAccent;
  dancer.stripe.material.emissiveIntensity = 0.08;

  if (nextState === "low") {
    dancer.stripe.material.color.set(0x6e315a);
    dancer.stripe.material.emissive.set(0x210018);
  } else {
    dancer.stripe.material.color.set(dancer.color);
    dancer.stripe.material.emissive.set(dancer.color);
  }
}

function energizeDancer(dancer) {
  dancer.intensity = Math.max(1.2, dancer.intensity);
  dancer.boostUntil = state.elapsed + 12;
  dancer.boostVisualActive = true;
  dancer.stripe.visible = true;
  dancer.stripe.material.color.set(COLORS.acid);
  dancer.stripe.material.emissive.set(COLORS.acid);
  dancer.stripe.material.emissiveIntensity = 1.45;
}

function finishEnergyBoost(dancer) {
  dancer.boostVisualActive = false;
  dancer.stripe.visible = dancer.hasAccent;
  dancer.stripe.material.color.set(dancer.color);
  dancer.stripe.material.emissive.set(dancer.color);
  dancer.stripe.material.emissiveIntensity = 0.08;
}

function showDancerMessage(dancer, speechType, tone) {
  let bubble = dancer.speechBubble;

  if (!bubble) {
    const element = document.createElement("div");
    const text = document.createElement("span");
    const speaker = document.createElement("small");
    element.append(text, speaker);
    speechLayer.append(element);

    bubble = {
      dancer,
      element,
      text,
      speaker,
      expiresAt: 0,
    };
    dancer.speechBubble = bubble;
    activeSpeechBubbles.push(bubble);
  }

  bubble.element.className = `speech-bubble ${tone}`;
  bubble.text.textContent = getUniqueSpeechMessage(speechType);
  bubble.speaker.textContent = dancer.name;
  bubble.expiresAt = performance.now() + 5000;
}

function removeSpeechBubble(index) {
  const bubble = activeSpeechBubbles[index];
  bubble.element.remove();
  bubble.dancer.speechBubble = null;
  activeSpeechBubbles.splice(index, 1);
}

function clearSpeechBubbles() {
  for (let i = activeSpeechBubbles.length - 1; i >= 0; i -= 1) {
    removeSpeechBubble(i);
  }
}

function updateSpeechBubbles() {
  const now = performance.now();

  for (let i = activeSpeechBubbles.length - 1; i >= 0; i -= 1) {
    const bubble = activeSpeechBubbles[i];
    const remaining = bubble.expiresAt - now;
    if (remaining <= 0) {
      removeSpeechBubble(i);
      continue;
    }

    bubble.dancer.head.getWorldPosition(speechWorldPosition);
    speechWorldPosition.y += 0.48;
    const distance = camera.position.distanceTo(speechWorldPosition);
    speechWorldPosition.project(camera);

    const visible =
      state.running &&
      speechWorldPosition.z > -1 &&
      speechWorldPosition.z < 1 &&
      Math.abs(speechWorldPosition.x) < 1.25 &&
      Math.abs(speechWorldPosition.y) < 1.25 &&
      distance < 20;

    if (!visible) {
      bubble.element.style.display = "none";
      continue;
    }

    const screenX = THREE.MathUtils.clamp(
      (speechWorldPosition.x * 0.5 + 0.5) * window.innerWidth,
      90,
      window.innerWidth - 90,
    );
    const screenY = THREE.MathUtils.clamp(
      (-speechWorldPosition.y * 0.5 + 0.5) * window.innerHeight,
      62,
      window.innerHeight - 34,
    );
    bubble.element.style.display = "block";
    bubble.element.style.left = `${screenX}px`;
    bubble.element.style.top = `${screenY}px`;
    bubble.element.style.opacity = remaining < 450 ? `${remaining / 450}` : "";
  }
}

function createParticles() {
  const colors = [COLORS.pink, COLORS.cyan, COLORS.acid, COLORS.violet];
  for (let i = 0; i < 170; i += 1) {
    const particle = new THREE.Mesh(
      new THREE.TetrahedronGeometry(rand(0.012, 0.045), 0),
      new THREE.MeshBasicMaterial({
        color: pick(colors),
        transparent: true,
        opacity: rand(0.25, 0.8),
      }),
    );
    resetParticle(particle, true);
    particles.push(particle);
    world.add(particle);
  }
}

function resetParticle(particle, initial = false) {
  particle.position.set(
    rand(-CONFIG.playerBoundsX, CONFIG.playerBoundsX),
    initial ? rand(0.2, 10) : 10,
    rand(CONFIG.roomBackZ + 2, CONFIG.playerMaxZ),
  );
  particle.userData.fallSpeed = rand(0.08, 0.42);
  particle.userData.spin = rand(-2, 2);
}

function createAudio() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;

  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = SYNTH_VOLUME;
  master.connect(context.destination);

  const delay = context.createDelay();
  delay.delayTime.value = 0.22;
  const delayGain = context.createGain();
  delayGain.gain.value = 0.18;
  delay.connect(delayGain).connect(delay);
  delay.connect(master);

  let nextNote = context.currentTime;
  let step = 0;
  const bpm = 136;
  const sixteenth = 60 / bpm / 4;

  function kick(time) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.setValueAtTime(145, time);
    oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.13);
    gain.gain.setValueAtTime(0.75, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);
    oscillator.connect(gain).connect(master);
    oscillator.start(time);
    oscillator.stop(time + 0.29);
  }

  function hat(time, open = false) {
    const bufferSize = context.sampleRate * (open ? 0.12 : 0.045);
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) data[i] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 6200;
    const gain = context.createGain();
    gain.gain.setValueAtTime(open ? 0.07 : 0.035, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.12 : 0.045));
    source.connect(filter).connect(gain).connect(master);
    source.start(time);
  }

  function bass(time, note) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    oscillator.type = "sawtooth";
    oscillator.frequency.value = note;
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(550, time);
    filter.frequency.exponentialRampToValueAtTime(130, time + 0.17);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.12, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.19);
    oscillator.connect(filter).connect(gain).connect(master);
    oscillator.start(time);
    oscillator.stop(time + 0.2);
  }

  function stab(time, note) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = note;
    gain.gain.setValueAtTime(0.04, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    oscillator.connect(gain);
    gain.connect(master);
    gain.connect(delay);
    oscillator.start(time);
    oscillator.stop(time + 0.12);
  }

  function scheduler() {
    while (nextNote < context.currentTime + 0.11) {
      if (step % 4 === 0) kick(nextNote);
      if (step % 2 === 0) hat(nextNote, step % 8 === 6);
      if ([0, 3, 6, 10, 12].includes(step)) {
        const notes = [55, 55, 65.41, 49, 73.42];
        bass(nextNote, notes[Math.floor(step / 3) % notes.length]);
      }
      if (step % 16 === 14 || step % 32 === 27) stab(nextNote, step % 32 === 27 ? 293.66 : 220);
      step = (step + 1) % 32;
      nextNote += sixteenth;
    }
  }

  const timer = window.setInterval(scheduler, 25);
  return { context, master, timer, bpm };
}

function setSynthVolume(volume) {
  if (!audio) return;
  const now = audio.context.currentTime;
  audio.master.gain.cancelScheduledValues(now);
  audio.master.gain.setTargetAtTime(volume, now, 0.16);
}

function setRadioStatus(label, status) {
  radioStatus.textContent = label;
  radioPanel.dataset.state = status;
}

function initializeSoundCloudRadio() {
  if (soundcloudWidget) return true;
  if (!window.SC?.Widget || !soundcloudPlayer) return false;

  soundcloudWidget = window.SC.Widget(soundcloudPlayer);
  const events = window.SC.Widget.Events;

  soundcloudWidget.bind(events.READY, () => {
    soundcloudReady = true;
    soundcloudWidget.setVolume(72);
    setRadioStatus(`${RADIO_LABEL} READY`, "ready");
    if (soundcloudRequested) soundcloudWidget.play();
  });

  soundcloudWidget.bind(events.PLAY, () => {
    if (!soundcloudRequested) {
      soundcloudWidget.pause();
      return;
    }
    if (soundcloudFallbackTimer) window.clearTimeout(soundcloudFallbackTimer);
    setSynthVolume(0);
    setRadioStatus(`LIVE // ${RADIO_LABEL}`, "live");
    soundcloudWidget.getCurrentSound((sound) => {
      if (!sound?.title) return;
      setRadioStatus(`LIVE // ${sound.title.toUpperCase()}`, "live");
    });
  });

  soundcloudWidget.bind(events.PAUSE, () => {
    if (!soundcloudRequested || !state.running) return;
    setSynthVolume(SYNTH_VOLUME);
    setRadioStatus("STREAM PAUSED // SYNTH LIVE", "fallback");
  });

  soundcloudWidget.bind(events.ERROR, () => {
    soundcloudReady = false;
    setSynthVolume(SYNTH_VOLUME);
    setRadioStatus("SOUNDCLOUD OFFLINE // SYNTH LIVE", "fallback");
  });

  return true;
}

function startSoundCloudRadio() {
  soundcloudRequested = true;
  setSynthVolume(SYNTH_VOLUME);
  setRadioStatus(`CONNECTING TO ${RADIO_LABEL}`, "connecting");

  if (initializeSoundCloudRadio() && soundcloudReady) {
    soundcloudWidget.setVolume(72);
    soundcloudWidget.play();
  }

  if (soundcloudFallbackTimer) window.clearTimeout(soundcloudFallbackTimer);
  soundcloudFallbackTimer = window.setTimeout(() => {
    if (soundcloudReady || !state.running) return;
    setSynthVolume(SYNTH_VOLUME);
    setRadioStatus("SYNTH LIVE // STREAM UNAVAILABLE", "fallback");
  }, 5000);
}

function stopSoundCloudRadio() {
  soundcloudRequested = false;
  if (soundcloudFallbackTimer) window.clearTimeout(soundcloudFallbackTimer);
  soundcloudWidget?.pause();
  setSynthVolume(0);
  setRadioStatus("RADIO PAUSED", "paused");
}

function resizeRenderer() {
  const aspect = window.innerWidth / window.innerHeight;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  const targetHeight = Math.max(180, Math.min(360, Math.floor(window.innerHeight * 0.42)));
  const targetWidth = Math.floor(targetHeight * aspect);
  renderer.setSize(targetWidth, targetHeight, false);
  canvas.style.width = "100%";
  canvas.style.height = "100%";
}

function updatePlayer(delta) {
  if (!state.running || (!state.locked && !state.inputFallback)) return;
  const move = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  forward.y = 0;
  forward.normalize();
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  right.y = 0;
  right.normalize();

  if (state.keys.KeyW || state.keys.ArrowUp) move.add(forward);
  if (state.keys.KeyS || state.keys.ArrowDown) move.sub(forward);
  if (state.keys.KeyD || state.keys.ArrowRight) move.add(right);
  if (state.keys.KeyA || state.keys.ArrowLeft) move.sub(right);

  const sprinting = state.keys.ShiftLeft || state.keys.ShiftRight;
  if (move.lengthSq() > 0) {
    move.normalize();
    const speed = sprinting ? 7 : 4.3;
    camera.position.addScaledVector(move, speed * delta);
    const bob = Math.sin(state.elapsed * (sprinting ? 15 : 10)) * 0.025;
    camera.position.y = CONFIG.playerEyeHeight + bob;
  } else {
    camera.position.y +=
      (CONFIG.playerEyeHeight - camera.position.y) * Math.min(1, delta * 8);
  }

  camera.position.x = THREE.MathUtils.clamp(
    camera.position.x,
    -CONFIG.playerBoundsX,
    CONFIG.playerBoundsX,
  );
  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z,
    CONFIG.playerMinZ,
    CONFIG.playerMaxZ,
  );
  resolveWallCollisions(camera.position);
  camera.position.x = THREE.MathUtils.clamp(
    camera.position.x,
    -CONFIG.playerBoundsX,
    CONFIG.playerBoundsX,
  );
  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z,
    CONFIG.playerMinZ,
    CONFIG.playerMaxZ,
  );
}

function updateDancer(dancer, time, delta) {
  const low = dancer.state === "low";
  const carrier = dancer.state === "carrier";
  const boostRemaining = Math.max(0, dancer.boostUntil - state.elapsed);
  const boost = THREE.MathUtils.clamp(boostRemaining / 2, 0, 1);
  const boosted = boost > 0 && !low;
  const danceSpeed = dancer.speed * (1 + boost * 0.48);
  const beatTime = time * danceSpeed * 4.2 + dancer.phase;
  const energy = low
    ? 0.18
    : dancer.isDJ
      ? 1.4
      : Math.min(2, dancer.intensity + boost * 0.72);
  const step = Math.sin(beatTime);
  const halfStep = Math.sin(beatTime * 0.5);
  const weightShift = Math.sin(beatTime * 0.5 + dancer.motionPhase);
  const breath = Math.sin(time * 1.7 + dancer.phase);
  const asymmetry = dancer.handedness * 0.035;
  const bounce = (1 - Math.cos(beatTime)) * 0.018 * energy;

  dancer.group.position.y = dancer.baseY + bounce;
  dancer.bodyRoot.position.x = low ? 0 : weightShift * 0.028 * energy;
  dancer.bodyRoot.position.y = -Math.abs(step) * 0.018 * energy;
  dancer.bodyRoot.position.z = 0;
  dancer.bodyRoot.rotation.x = low
    ? 0.22
    : dancer.posture + Math.sin(beatTime * 0.25) * 0.022 * energy;
  dancer.bodyRoot.rotation.y = low ? 0 : weightShift * 0.025 * energy;
  dancer.bodyRoot.rotation.z = low ? 0.06 : weightShift * 0.035 * energy;
  dancer.torso.rotation.x = low ? 0.16 : 0;
  dancer.torso.rotation.z = low ? 0.05 : weightShift * 0.025 * energy;
  dancer.torso.scale.y = 1 + breath * 0.008;
  dancer.pelvis.rotation.set(
    0,
    low ? 0 : step * 0.055 * energy,
    low ? 0 : -weightShift * 0.025 * energy,
  );
  dancer.head.position.y = dancer.headBaseY + breath * 0.006;
  dancer.head.rotation.x = low ? 0.08 : -dancer.posture * 0.4 + breath * 0.008;
  dancer.head.rotation.y =
    Math.sin(beatTime * 0.31 + dancer.motionPhase) * 0.12 * energy;
  dancer.head.rotation.z = weightShift * 0.025 * energy;
  dancer.hair.rotation.x =
    -Math.sin(beatTime * 0.31 + dancer.motionPhase) *
    0.018 *
    dancer.hair.userData.sway *
    energy;
  dancer.hair.rotation.z =
    -weightShift * 0.025 * dancer.hair.userData.sway * energy;
  const blinkCycle = (time * 0.32 + dancer.blinkPhase) % 1;
  const blinkScale =
    blinkCycle > 0.96 ? Math.max(0.12, Math.abs(blinkCycle - 0.98) / 0.02) : 1;
  dancer.faceEyes.forEach((eye) => {
    eye.scale.y = eye.userData.openScaleY * blinkScale;
  });

  dancer.leftArm.pivot.rotation.set(weightShift * 0.025, 0, -0.12 - asymmetry);
  dancer.rightArm.pivot.rotation.set(-weightShift * 0.025, 0, 0.12 - asymmetry);
  dancer.leftArm.elbow.rotation.set(-0.18 - asymmetry, 0, 0);
  dancer.rightArm.elbow.rotation.set(-0.18 + asymmetry, 0, 0);
  dancer.leftArm.hand.rotation.set(-0.08, 0, weightShift * 0.08);
  dancer.rightArm.hand.rotation.set(-0.08, 0, weightShift * 0.08);
  dancer.leftLeg.pivot.rotation.set(0, 0, 0);
  dancer.rightLeg.pivot.rotation.set(0, 0, 0);
  dancer.leftLeg.knee.rotation.set(0.06 + Math.max(0, -step) * 0.12 * energy, 0, 0);
  dancer.rightLeg.knee.rotation.set(0.06 + Math.max(0, step) * 0.12 * energy, 0, 0);

  if (low) {
    dancer.leftArm.pivot.rotation.x = -0.12;
    dancer.rightArm.pivot.rotation.x = -0.12;
    dancer.leftArm.elbow.rotation.x = -0.08;
    dancer.rightArm.elbow.rotation.x = -0.08;
    dancer.leftLeg.pivot.rotation.x = step * 0.018;
    dancer.rightLeg.pivot.rotation.x = -step * 0.018;
    dancer.leftLeg.knee.rotation.x = 0.08;
    dancer.rightLeg.knee.rotation.x = 0.08;
  } else {
    const wild = (carrier ? 1.15 : 1) + boost * 0.45;
    if (dancer.bentDance) {
      const bendPulse = Math.sin(beatTime * 0.6 + dancer.motionPhase);
      const kneePulse = Math.max(0, Math.sin(beatTime + dancer.motionPhase));
      dancer.bodyRoot.position.y -= 0.18 + Math.abs(step) * 0.018;
      dancer.bodyRoot.position.z = 0.2 + Math.abs(bendPulse) * 0.035;
      dancer.bodyRoot.rotation.x = dancer.bendDepth + bendPulse * 0.045;
      dancer.bodyRoot.rotation.y = weightShift * 0.08;
      dancer.bodyRoot.rotation.z = weightShift * 0.05;
      dancer.torso.rotation.x = 0.16 + bendPulse * 0.045;
      dancer.torso.rotation.z = weightShift * 0.035;
      dancer.pelvis.rotation.x = -0.18 + step * 0.045;
      dancer.pelvis.rotation.y = step * 0.18;
      dancer.pelvis.rotation.z = -weightShift * 0.07;
      dancer.head.rotation.x = -0.26 + breath * 0.018;
      dancer.head.rotation.y = weightShift * 0.16;
      dancer.head.rotation.z = -weightShift * 0.035;
      dancer.leftArm.pivot.rotation.x = -0.9 + halfStep * 0.12;
      dancer.rightArm.pivot.rotation.x = -0.9 - halfStep * 0.12;
      dancer.leftArm.pivot.rotation.z = -0.34 + weightShift * 0.08;
      dancer.rightArm.pivot.rotation.z = 0.34 + weightShift * 0.08;
      dancer.leftArm.elbow.rotation.x = -0.74 + step * 0.1;
      dancer.rightArm.elbow.rotation.x = -0.74 - step * 0.1;
      dancer.leftLeg.pivot.rotation.x = -0.2 + step * 0.04;
      dancer.rightLeg.pivot.rotation.x = -0.2 - step * 0.04;
      dancer.leftLeg.pivot.rotation.z = -0.09;
      dancer.rightLeg.pivot.rotation.z = 0.09;
      dancer.leftLeg.knee.rotation.x = 0.46 + kneePulse * 0.16;
      dancer.rightLeg.knee.rotation.x = 0.46 + (1 - kneePulse) * 0.16;
    } else if (dancer.danceStyle === "handsUp") {
      dancer.leftArm.pivot.rotation.z = -1.58 - halfStep * 0.14 * wild;
      dancer.rightArm.pivot.rotation.z = 1.58 - halfStep * 0.14 * wild;
      dancer.leftArm.elbow.rotation.z = -0.34 + step * 0.1;
      dancer.rightArm.elbow.rotation.z = 0.34 - step * 0.1;
    } else if (dancer.danceStyle === "hipSway") {
      dancer.bodyRoot.rotation.z = halfStep * 0.065 * energy;
      dancer.pelvis.rotation.y = step * 0.16 * energy;
      dancer.pelvis.rotation.z = halfStep * 0.09 * energy;
      dancer.leftArm.pivot.rotation.z = -0.34 - halfStep * 0.18;
      dancer.rightArm.pivot.rotation.z = 0.34 - halfStep * 0.18;
      dancer.leftArm.elbow.rotation.x = -0.55;
      dancer.rightArm.elbow.rotation.x = -0.55;
    } else if (dancer.danceStyle === "bodyRoll") {
      dancer.bodyRoot.rotation.x = Math.sin(beatTime * 0.5) * 0.06 * energy;
      dancer.torso.rotation.x = Math.sin(beatTime * 0.5 + 0.9) * 0.08 * energy;
      dancer.pelvis.rotation.x = Math.sin(beatTime * 0.5 - 0.7) * 0.06 * energy;
      dancer.leftArm.pivot.rotation.z = -0.65 + halfStep * 0.16;
      dancer.rightArm.pivot.rotation.z = 0.65 + halfStep * 0.16;
      dancer.leftArm.elbow.rotation.x = -0.75;
      dancer.rightArm.elbow.rotation.x = -0.75;
    } else if (dancer.danceStyle === "pose") {
      const poseBlend = Math.sin(beatTime * 0.25);
      dancer.bodyRoot.rotation.z = poseBlend * 0.06;
      dancer.pelvis.rotation.z = -poseBlend * 0.1;
      dancer.leftArm.pivot.rotation.z = -0.96 - poseBlend * 0.58;
      dancer.rightArm.pivot.rotation.z = 0.96 - poseBlend * 0.58;
      dancer.leftArm.elbow.rotation.x = -0.85 - poseBlend * 0.3;
      dancer.rightArm.elbow.rotation.x = -0.85 + poseBlend * 0.3;
    } else if (dancer.danceStyle === "groove") {
      dancer.leftArm.pivot.rotation.x = -0.75 + step * 0.28;
      dancer.rightArm.pivot.rotation.x = -0.75 - step * 0.28;
      dancer.leftArm.pivot.rotation.z = -0.3;
      dancer.rightArm.pivot.rotation.z = 0.3;
      dancer.leftArm.elbow.rotation.x = -0.72;
      dancer.rightArm.elbow.rotation.x = -0.72;
    } else if (dancer.danceStyle === "stomp") {
      dancer.leftArm.pivot.rotation.z = -0.58 + step * 0.13;
      dancer.rightArm.pivot.rotation.z = 0.58 + step * 0.13;
      dancer.leftArm.elbow.rotation.x = -0.44;
      dancer.rightArm.elbow.rotation.x = -0.44;
      dancer.leftLeg.knee.rotation.x = Math.max(0, step) * 0.32;
      dancer.rightLeg.knee.rotation.x = Math.max(0, -step) * 0.32;
    } else if (dancer.danceStyle === "dj") {
      dancer.leftArm.pivot.rotation.x = -1.05 + step * 0.15;
      dancer.rightArm.pivot.rotation.x = -1.05 - step * 0.15;
      dancer.leftArm.pivot.rotation.z = -0.28;
      dancer.rightArm.pivot.rotation.z = 0.28;
      dancer.leftArm.elbow.rotation.x = -0.72;
      dancer.rightArm.elbow.rotation.x = -0.72;
    } else {
      dancer.leftArm.pivot.rotation.z = -0.32 - halfStep * 0.18 * wild;
      dancer.rightArm.pivot.rotation.z = 0.32 - halfStep * 0.18 * wild;
      dancer.leftArm.elbow.rotation.x = -0.4 + step * 0.18;
      dancer.rightArm.elbow.rotation.x = -0.4 - step * 0.18;
    }

    if (!dancer.bentDance) {
      dancer.leftLeg.pivot.rotation.x = step * 0.075 * energy;
      dancer.rightLeg.pivot.rotation.x = -step * 0.075 * energy;
      dancer.leftLeg.pivot.rotation.z = -0.035;
      dancer.rightLeg.pivot.rotation.z = 0.035;
    }

    if (boosted) {
      const doubleBeat = Math.sin(beatTime * 2);
      dancer.group.position.y += Math.max(0, doubleBeat) * 0.045 * boost;
      dancer.bodyRoot.rotation.y += doubleBeat * 0.075 * boost;
      dancer.bodyRoot.rotation.z += weightShift * 0.055 * boost;
      dancer.leftArm.pivot.rotation.x += step * 0.24 * boost;
      dancer.rightArm.pivot.rotation.x -= step * 0.24 * boost;
      dancer.leftArm.elbow.rotation.z -= halfStep * 0.12 * boost;
      dancer.rightArm.elbow.rotation.z += halfStep * 0.12 * boost;
      dancer.leftLeg.knee.rotation.x += Math.max(0, -doubleBeat) * 0.16 * boost;
      dancer.rightLeg.knee.rotation.x += Math.max(0, doubleBeat) * 0.16 * boost;
      dancer.stripe.material.emissiveIntensity =
        1.05 + state.beatPulse * 1.4 + Math.max(0, doubleBeat) * 0.45;
    }
  }

  if (!boosted && dancer.boostVisualActive) finishEnergyBoost(dancer);

  if (carrier) {
    dancer.carrierRing.rotation.z += delta * 2.8;
    dancer.carrierRing.scale.setScalar(1 + Math.sin(time * 7 + dancer.phase) * 0.14);
    dancer.lowIcon.visible = false;
  }

  if (low) {
    dancer.lowIcon.rotation.y += delta * 2.2;
    dancer.lowIcon.position.y = 3.28 + Math.sin(time * 4 + dancer.phase) * 0.13;
  }

  if (!dancer.isDJ && !low) {
    dancer.driftTimer -= delta;
    if (dancer.driftTimer <= 0) {
      dancer.drift.set(rand(-1, 1), rand(-1, 1)).normalize();
      dancer.driftTimer = rand(2.5, 8);
    }
    const driftAmount = dancer.closeCrowd ? 0.024 : carrier ? 0.045 : 0.08;
    dancer.group.position.x += dancer.drift.x * delta * driftAmount;
    dancer.group.position.z += dancer.drift.y * delta * driftAmount;
    if (dancer.closeCrowd && dancer.clusterAnchor) {
      dancer.group.position.x += (dancer.clusterAnchor.x - dancer.group.position.x) * delta * 0.42;
      dancer.group.position.z += (dancer.clusterAnchor.z - dancer.group.position.z) * delta * 0.42;
    }
    if (carrier && dancer.dealerAnchor) {
      dancer.group.position.x += (dancer.dealerAnchor.x - dancer.group.position.x) * delta * 0.35;
      dancer.group.position.z += (dancer.dealerAnchor.z - dancer.group.position.z) * delta * 0.35;
    }
    dancer.group.position.x = THREE.MathUtils.clamp(
      dancer.group.position.x,
      -CONFIG.playerBoundsX + 1,
      CONFIG.playerBoundsX - 1,
    );
    dancer.group.position.z = THREE.MathUtils.clamp(
      dancer.group.position.z,
      CONFIG.playerMinZ + 1,
      CONFIG.playerMaxZ - 1,
    );
    resolveWallCollisions(dancer.group.position, 0.35);
    dancer.zoneId = getZoneAt(dancer.group.position.x, dancer.group.position.z).id;
    if (carrier && dancer.dealerAnchor && !isDealerZoneId(dancer.zoneId)) {
      dancer.group.position.x = dancer.dealerAnchor.x;
      dancer.group.position.z = dancer.dealerAnchor.z;
      dancer.zoneId = getZoneAt(dancer.group.position.x, dancer.group.position.z).id;
    }
  }
}

function updateEnvironment(time, delta) {
  state.beat = (time * 136) / 60;
  const beatFraction = state.beat % 1;
  state.beatPulse = Math.exp(-beatFraction * 8);

  animatedLights.forEach(({ light, phase, speed }, index) => {
    const base = index === 0 ? 6.05 : 3.08;
    light.intensity = base + state.beatPulse * 5.72 + Math.sin(time * speed + phase) * 0.99;
  });

  pulses.forEach((mesh) => {
    const scale = 1 + state.beatPulse * 0.13;
    mesh.scale.set(scale, 1, scale);
    mesh.material.emissiveIntensity = 0.08 + state.beatPulse * 0.28;
  });

  lasers.forEach((laser) => {
    laser.rotation.y += delta * laser.userData.speed;
    laser.rotation.z += Math.sin(time * 0.5 + laser.userData.phase) * delta * 0.14;
    laser.material.opacity = 0.039 + state.beatPulse * 0.077;
  });

  if (discoCore) {
    discoCore.rotation.x += delta * 0.23;
    discoCore.rotation.y += delta * 0.42;
    const scale = 1 + state.beatPulse * 0.08;
    discoCore.scale.setScalar(scale);
  }

  particles.forEach((particle) => {
    if (particle.userData.burst) return;
    particle.position.y -= particle.userData.fallSpeed * delta;
    particle.rotation.x += particle.userData.spin * delta;
    particle.rotation.z += particle.userData.spin * delta * 0.7;
    if (particle.position.y < 0.1) resetParticle(particle);
  });
}

function updateGameplay(delta) {
  if (!state.running) return;
  state.elapsed += delta;

  const lowCount = dancers.filter((dancer) => dancer.state === "low").length;
  const normalCount = dancers.length - lowCount;
  const drain = 0.35 + lowCount * 0.07;
  const recovery = normalCount * 0.013;
  state.vibe = THREE.MathUtils.clamp(state.vibe + (recovery - drain) * delta, 0, 100);

  const lowEnergyInterval = Math.max(
    CONFIG.lowEnergyMinInterval,
    CONFIG.lowEnergyBaseInterval - state.revived * 0.35,
  );
  if (state.elapsed - state.lastLowSpawn > lowEnergyInterval) {
    const candidates = dancers.filter(
      (dancer) => dancer.state === "normal" && dancer.boostUntil <= state.elapsed,
    );
    if (candidates.length > 0 && lowCount < CONFIG.maxLowEnergy) {
      const fadingDancer = pick(candidates);
      setDancerState(fadingDancer, "low");
      showDancerMessage(fadingDancer, "needsEnergy", "low");
      state.lastLowSpawn = state.elapsed;
      showMessage("SOMEONE IS FADING", "THE ROOM IS LOSING ENERGY");
    }
  }

  const carrierCount = dancers.filter((dancer) => dancer.state === "carrier").length;
  if (carrierCount < 3 && state.elapsed - state.lastCarrierSpawn > 4) {
    const candidates = dancers.filter(isDealerCandidate);
    if (candidates.length > 0) {
      setDancerState(pick(candidates), "carrier");
      state.lastCarrierSpawn = state.elapsed;
    }
  }

  if (state.vibe < 26) {
    dangerFlash.classList.toggle("active", Math.sin(state.elapsed * 7) > 0.3);
  } else {
    dangerFlash.classList.remove("active");
  }

  if (state.vibe <= 0) endGame(false);
  if (state.revived >= CONFIG.goal) endGame(true);
  updateHUD();
}

function updateTarget() {
  if (!state.running || !state.locked) {
    state.target = null;
    interactionPrompt.classList.remove("visible");
    return;
  }

  raycaster.setFromCamera(centerScreen, camera);
  const hits = raycaster.intersectObjects(targetMeshes, false);
  const hit =
    hits.find((result) => {
      const dancer = result.object.userData.dancer;
      return dancer.isDJ || dancer.state === "low";
    }) ?? hits.find((result) => result.object.userData.dancer);
  state.target = hit?.object.userData.dancer ?? null;

  if (!state.target) {
    targetCard.className = "target-card";
    targetTag.textContent = "NO SIGNAL";
    targetName.textContent = "SCAN THE CROWD";
    targetDistance.textContent = "Move closer to interact";
    interactionPrompt.classList.remove("visible");
    return;
  }

  const distance = hit.distance;
  const dancer = state.target;
  const canInteract = distance <= CONFIG.interactDistance;
  const targetState = dancer.state === "carrier" ? "normal" : dancer.state;

  targetCard.className = `target-card ${dancer.isDJ ? "dj" : targetState}`;
  targetName.textContent = dancer.name;
  targetDistance.textContent = `${distance.toFixed(1)}M // ${
    distance <= CONFIG.interactDistance ? "IN RANGE" : "MOVE CLOSER"
  }`;

  if (dancer.isDJ) {
    targetTag.textContent = "DJ ON DECK";
    interactionText.textContent = "YELL AT DJ";
  } else if (dancer.state === "carrier") {
    targetTag.textContent = "DANCER";
    interactionText.textContent = "TALK";
  } else if (dancer.state === "low") {
    targetTag.textContent = "LOW ENERGY";
    interactionText.textContent = state.charges > 0 ? "GIVE SOME DRUGS" : "CHECK ON THEM";
  } else {
    targetTag.textContent = "DANCER";
    interactionText.textContent = "SAY HELLO";
  }

  interactionPrompt.classList.toggle("visible", canInteract);
}

function interact() {
  if (!state.running || !state.target) return;
  const distance = camera.position.distanceTo(state.target.group.position);
  if (distance > CONFIG.interactDistance + 0.5) return;

  const dancer = state.target;
  if (dancer.isDJ) {
    const speechType = state.vibe < 45 ? "djLowVibe" : "djHype";
    showDancerMessage(dancer, speechType, "dj");
  } else if (dancer.state === "carrier") {
    if (state.charges >= CONFIG.maxCharges) {
      showDancerMessage(dancer, "carrierFull", "carrier");
      showMessage("DRUGS FULL", "FIND SOMEONE WHO NEEDS DRUGS");
      return;
    }
    state.charges += 1;
    setDancerState(dancer, "normal");
    state.lastCarrierSpawn = state.elapsed;
    state.vibe = Math.min(100, state.vibe + 1.5);
    emitBurst(dancer.group.position, COLORS.cyan);
    showDancerMessage(dancer, "gaveEnergy", "carrier");
    showMessage("+1 DRUG", `${dancer.name} PASSED THE SIGNAL`);
  } else if (dancer.state === "low") {
    if (state.charges <= 0) {
      showDancerMessage(dancer, "needsEnergy", "low");
      showMessage("NO DRUGS", "CHECK SMOKING AREA OR WC");
      return;
    }
    state.charges -= 1;
    state.revived += 1;
    setDancerState(dancer, "normal");
    energizeDancer(dancer);
    state.vibe = Math.min(100, state.vibe + 14);
    emitBurst(dancer.group.position, COLORS.pink);
    showDancerMessage(dancer, "receivedEnergy", "boost");
    showMessage("BACK ON THE BEAT", `${dancer.name} IS MOVING AGAIN`);
  } else {
    showDancerMessage(dancer, getDancerSpeechType(dancer), "normal");
  }
  updateHUD();
}

function emitBurst(position, color) {
  for (let i = 0; i < 18; i += 1) {
    const shard = new THREE.Mesh(
      new THREE.TetrahedronGeometry(rand(0.035, 0.09), 0),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 }),
    );
    shard.position.copy(position).add(new THREE.Vector3(0, 1.5, 0));
    shard.userData.velocity = new THREE.Vector3(rand(-2.5, 2.5), rand(0.7, 3.6), rand(-2.5, 2.5));
    shard.userData.life = 1;
    shard.userData.burst = true;
    particles.push(shard);
    world.add(shard);
  }
}

function updateBurstParticles(delta) {
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    if (!particle.userData.burst) continue;
    particle.userData.life -= delta * 1.45;
    particle.userData.velocity.y -= delta * 4.2;
    particle.position.addScaledVector(particle.userData.velocity, delta);
    particle.rotation.x += delta * 6;
    particle.material.opacity = Math.max(0, particle.userData.life);
    if (particle.userData.life <= 0) {
      world.remove(particle);
      particle.geometry.dispose();
      particle.material.dispose();
      particles.splice(i, 1);
    }
  }
}

function updateHUD() {
  const roundedVibe = Math.round(state.vibe);
  const playerZone = getZoneAt(camera.position.x, camera.position.z);
  state.zone = playerZone.id;
  vibeValue.textContent = `${roundedVibe}%`;
  vibeFill.style.width = `${roundedVibe}%`;
  vibeFill.style.filter = state.vibe < 30 ? "hue-rotate(310deg) saturate(1.5)" : "";
  revivedValue.textContent = `${state.revived} / ${CONFIG.goal}`;
  chargeValue.textContent = `${state.charges} / ${CONFIG.maxCharges}`;
  zoneValue.textContent = playerZone.label;

  if (state.charges === 0) {
    objectiveText.textContent = "Talk to people in the smoking area or WC. Some are carrying.";
  } else {
    objectiveText.textContent = "Find a pink low-energy dancer and transfer the drugs.";
  }
}

function showMessage(title, subtitle) {
  const message = document.createElement("div");
  message.className = "game-message";
  message.innerHTML = `${title}<small>${subtitle}</small>`;
  messageStack.append(message);
  window.setTimeout(() => message.remove(), 1950);
}

function setMouseControlHint(fallback = false) {
  mouseControlHint.innerHTML = fallback
    ? "<kbd>DRAG</kbd> LOOK"
    : "<kbd>ESC</kbd> RELEASE MOUSE";
}

function enableInputFallback() {
  state.inputFallback = true;
  state.locked = false;
  state.dragLook = false;
  setMouseControlHint(true);
  pauseCard.classList.add("hidden");

  if (!state.pointerNoticeShown) {
    state.pointerNoticeShown = true;
    showMessage("MOUSE LOCK UNAVAILABLE", "WASD TO MOVE // CLICK + DRAG TO LOOK");
  }
}

function requestInputFocus() {
  if (!state.running) return;

  if (!canvas.requestPointerLock) {
    enableInputFallback();
    return;
  }

  try {
    const lockRequest = canvas.requestPointerLock();
    if (lockRequest?.catch) {
      lockRequest.catch(() => enableInputFallback());
    }
  } catch {
    enableInputFallback();
  }
}

function endGame(won) {
  if (!state.running) return;
  state.running = false;
  clearSpeechBubbles();
  stopSoundCloudRadio();
  audio?.context.suspend();
  document.exitPointerLock?.();
  hud.classList.add("hidden");
  pauseCard.classList.add("hidden");
  endScreen.classList.remove("hidden");

  document.querySelector("#result-kicker").textContent = won ? "SIGNAL RESTORED" : "SIGNAL LOST";
  document.querySelector("#result-title").innerHTML = won ? "THE FLOOR<br />IS ALIVE" : "THE ROOM<br />WENT DARK";
  document.querySelector("#result-copy").textContent = won
    ? "You carried the room through the drop."
    : "Too many dancers faded before the signal reached them.";
  document.querySelector("#result-revived").textContent = state.revived;
  document.querySelector("#result-time").textContent = formatTime(state.elapsed);
  document.querySelector("#result-vibe").textContent = `${Math.round(state.vibe)}%`;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainder = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function resetGame() {
  clearSpeechBubbles();
  state.vibe = 78;
  state.charges = 0;
  state.revived = 0;
  state.elapsed = 0;
  state.lastLowSpawn = 0;
  state.lastCarrierSpawn = 0;
  state.target = null;
  state.dragLook = false;
  camera.position.set(CONFIG.playerStartX, CONFIG.playerEyeHeight, CONFIG.playerStartZ);
  camera.rotation.set(0, CONFIG.playerStartYaw, 0);

  dancers.forEach((dancer) => {
    dancer.boostUntil = 0;
    dancer.boostVisualActive = false;
    setDancerState(dancer, "normal");
    dancer.intensity = rand(0.68, 1.05);
  });
  assignDealerCarriers();
  shuffle(dancers.filter((dancer) => dancer.state === "normal"))
    .slice(0, CONFIG.startingLowEnergy)
    .forEach((dancer) => setDancerState(dancer, "low"));
  updateHUD();
}

function startGame() {
  if (!audio) audio = createAudio();
  audio?.context.resume();
  startSoundCloudRadio();
  state.started = true;
  state.running = true;
  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  hud.classList.remove("hidden");
  pauseCard.classList.add("hidden");
  setMouseControlHint(false);
  requestInputFocus();
  showMessage("KEEP THE ROOM ALIVE", "TALK IN SMOKING AREA OR WC");
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;

  updatePlayer(delta);
  updateEnvironment(time, delta);
  dancers.forEach((dancer) => updateDancer(dancer, time, delta));
  if (dj) updateDancer(dj, time, delta);
  updateGameplay(delta);
  updateTarget();
  updateBurstParticles(delta);

  // Slight camera quantization recreates the unstable sub-pixel motion of old hardware.
  const originalX = camera.position.x;
  const originalY = camera.position.y;
  const originalZ = camera.position.z;
  camera.position.x = Math.round(camera.position.x * 700) / 700;
  camera.position.y = Math.round(camera.position.y * 700) / 700;
  camera.position.z = Math.round(camera.position.z * 700) / 700;
  renderer.render(scene, camera);
  updateSpeechBubbles();
  camera.position.set(originalX, originalY, originalZ);
}

window.addEventListener("resize", resizeRenderer);
window.addEventListener("load", initializeSoundCloudRadio);
window.addEventListener("keydown", (event) => {
  state.keys[event.code] = true;
  if (event.code === "KeyE" && !event.repeat) interact();
});
window.addEventListener("keyup", (event) => {
  state.keys[event.code] = false;
});
canvas.addEventListener("mousedown", () => {
  if (state.inputFallback && state.running) state.dragLook = true;
});
window.addEventListener("mouseup", () => {
  state.dragLook = false;
});
window.addEventListener("mousemove", (event) => {
  if (!state.running || (!state.locked && !(state.inputFallback && state.dragLook))) return;
  camera.rotation.y -= event.movementX * 0.0022;
  camera.rotation.x -= event.movementY * 0.0022;
  camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x, -1.25, 1.25);
});
document.addEventListener("pointerlockchange", () => {
  state.locked = document.pointerLockElement === canvas;
  if (state.locked) {
    state.inputFallback = false;
    state.dragLook = false;
    setMouseControlHint(false);
  }
  if (state.started && state.running) {
    pauseCard.classList.toggle("hidden", state.locked || state.inputFallback);
  }
});

startButton.addEventListener("click", startGame);
pauseCard.addEventListener("click", () => {
  requestInputFocus();
});
canvas.addEventListener("click", () => {
  if (state.started && state.running && !state.locked) requestInputFocus();
});
restartButton.addEventListener("click", () => {
  resetGame();
  startGame();
});

createRoom();
populateCrowd();
createParticles();
// initializeSoundCloudRadio();
resizeRenderer();
updateHUD();
animate();
