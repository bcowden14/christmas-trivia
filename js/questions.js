/**
 * 5th Grade Christmas Trivia — 8 Categories & 200 Hand-Crafted Multiple-Choice Questions (25 per category)
 *
 * Every question is custom-written for 5th graders with:
 * - 1 accurate correct answer (matches `a`)
 * - 2 genuinely plausible, context-matched distractors
 * - 1 one-of-a-kind, never-repeated funny pop-culture answer
 *
 * Choices are shuffled into A, B, C, D automatically when displayed.
 */

export const DEFAULT_CATEGORIES = [
  {
    "id": "movies",
    "name": "Christmas Movies",
    "shortName": "Movies",
    "icon": "🎬",
    "color": "#B91C1C",
    "textColor": "#FFFDF7"
  },
  {
    "id": "songs",
    "name": "Holiday Songs",
    "shortName": "Songs",
    "icon": "🎵",
    "color": "#166534",
    "textColor": "#FFFDF7"
  },
  {
    "id": "santa",
    "name": "Santa & Reindeer",
    "shortName": "Santa",
    "icon": "🦌",
    "color": "#B45309",
    "textColor": "#FFFDF7"
  },
  {
    "id": "traditions",
    "name": "World Traditions",
    "shortName": "Traditions",
    "icon": "🌍",
    "color": "#1D4ED8",
    "textColor": "#FFFDF7"
  },
  {
    "id": "treats",
    "name": "Holiday Treats",
    "shortName": "Treats",
    "icon": "🍪",
    "color": "#9F1239",
    "textColor": "#FFFDF7"
  },
  {
    "id": "winter",
    "name": "Winter & Snow",
    "shortName": "Winter",
    "icon": "❄️",
    "color": "#0F766E",
    "textColor": "#FFFDF7"
  },
  {
    "id": "stories",
    "name": "Christmas Stories",
    "shortName": "Stories",
    "icon": "📖",
    "color": "#7C2D12",
    "textColor": "#FFFDF7"
  },
  {
    "id": "northpole",
    "name": "North Pole Fun",
    "shortName": "North Pole",
    "icon": "🎁",
    "color": "#15803D",
    "textColor": "#FFFDF7"
  }
];

export const QUESTION_BANK = {
  "movies": [
    {
      "q": "In the movie \"Elf,\" what are the four main food groups according to Buddy?",
      "a": "Candy, candy canes, candy corns, and syrup",
      "choices": [
        "Candy, candy canes, candy corns, and syrup",
        "Gingerbread, hot cocoa, marshmallows, and frosting",
        "Peppermints, fudge, sugar cookies, and eggnog",
        "Golden apples, suspicious stew, cooked porkchops, and Minecraft cake"
      ]
    },
    {
      "q": "In \"Elf,\" what is the name of the New York department store where Buddy works in the North Pole display?",
      "a": "Gimbels",
      "choices": [
        "Gimbels",
        "Macy's",
        "Bloomingdale's",
        "The Roblox Dress to Impress VIP Boutique"
      ]
    },
    {
      "q": "In \"Home Alone,\" where is the McCallister family flying for Christmas vacation when they accidentally leave Kevin behind?",
      "a": "Paris, France",
      "choices": [
        "Paris, France",
        "London, England",
        "Miami, Florida",
        "Tilted Towers on the Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"Home Alone 2: Lost in New York,\" what is the name of the giant toy store Kevin visits?",
      "a": "Duncan's Toy Chest",
      "choices": [
        "Duncan's Toy Chest",
        "FAO Schwarz",
        "Henson's Holiday Emporium",
        "A giant LEGO brick warehouse with no shoes allowed"
      ]
    },
    {
      "q": "What nickname do burglars Harry and Marv give themselves in the first \"Home Alone\" movie?",
      "a": "The Wet Bandits",
      "choices": [
        "The Wet Bandits",
        "The Sticky Bandits",
        "The Midnight Burglars",
        "The Sussy Impostors Who Forgot to Vent"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what is the \"first gift of Christmas\" that Santa gives to the Hero Boy?",
      "a": "A silver sleigh bell from Santa's sleigh",
      "choices": [
        "A silver sleigh bell from Santa's sleigh",
        "A golden pocket watch from the Conductor",
        "A brass train whistle carved at the North Pole",
        "A Master Ball with a sleepy Snorlax inside"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what word does the Conductor punch into the Hero Boy's golden train ticket?",
      "a": "BELIEVE",
      "choices": [
        "BELIEVE",
        "LEADER",
        "FRIEND",
        "ERAS TOUR"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" by how many sizes does the Grinch's heart grow on Christmas morning?",
      "a": "Three sizes",
      "choices": [
        "Three sizes",
        "Two sizes",
        "Five sizes",
        "Big enough to inhale a whole Kirby warp star"
      ]
    },
    {
      "q": "What is the name of the mountain overlooking Whoville where the Grinch lives with his dog Max?",
      "a": "Mount Crumpit",
      "choices": [
        "Mount Crumpit",
        "Mount Frostbite",
        "Mount Whoberry",
        "Shrek's swamp right next to Lord Farquaad's castle"
      ]
    },
    {
      "q": "In the classic 1964 \"Rudolph the Red-Nosed Reindeer,\" what job does Hermey the Elf dream of having instead of making toys?",
      "a": "Being a dentist",
      "choices": [
        "Being a dentist",
        "Being a baker",
        "Being a sleigh mechanic",
        "Flipping Krabby Patties alongside SpongeBob"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" who is the prospector searching for silver and gold who helps Rudolph?",
      "a": "Yukon Cornelius",
      "choices": [
        "Yukon Cornelius",
        "King Moonracer",
        "Sam the Snowman",
        "Wario hunting for floating gold Mario coins"
      ]
    },
    {
      "q": "In the 1969 animated \"Frosty the Snowman,\" what is the name of the magician who owns the magic silk hat?",
      "a": "Professor Hinkle",
      "choices": [
        "Professor Hinkle",
        "Professor Twinkle",
        "Captain Winter",
        "Doctor Strange opening a portal to gym class"
      ]
    },
    {
      "q": "In \"A Charlie Brown Christmas,\" which Peanuts character explains the true meaning of Christmas onstage under a spotlight?",
      "a": "Linus",
      "choices": [
        "Linus",
        "Schroeder",
        "Lucy",
        "Bluey's dad Bandit doing a dramatic puppet show"
      ]
    },
    {
      "q": "In \"The Santa Clause,\" what is the name of Scott Calvin's young son who convinces him to put on the Santa suit?",
      "a": "Charlie",
      "choices": [
        "Charlie",
        "Bernard",
        "Curtis",
        "Greg Heffley trying to dodge the Cheese Touch"
      ]
    },
    {
      "q": "In the animated movie \"Klaus,\" what is the name of the spoiled postman sent to the frozen island town of Smeerensburg?",
      "a": "Jesper",
      "choices": [
        "Jesper",
        "Mogens",
        "Alva",
        "Sonic the Hedgehog delivering mail at Mach 5"
      ]
    },
    {
      "q": "In \"Arthur Christmas,\" what is the name of Santa's high-tech, mile-wide stealth spaceship sleigh?",
      "a": "The S-1",
      "choices": [
        "The S-1",
        "The North Star Express",
        "The Turbo Sleigh 3000",
        "The Millennium Falcon piloted by Chewbacca"
      ]
    },
    {
      "q": "In \"A Christmas Story,\" what specific gift does nine-year-old Ralphie Parker desperately want for Christmas?",
      "a": "A Red Ryder BB gun",
      "choices": [
        "A Red Ryder BB gun",
        "A silver Lionel electric train set",
        "A Little Orphan Annie secret decoder ring",
        "A MrBeast challenge where the last kid holding a fruitcake wins $10,000"
      ]
    },
    {
      "q": "In \"The Nightmare Before Christmas,\" what is Jack Skellington's official title in Halloween Town?",
      "a": "The Pumpkin King",
      "choices": [
        "The Pumpkin King",
        "The Shadow Mayor",
        "The Skeleton Prince",
        "Chief of Police right next to Dog Man and Lil' Petey"
      ]
    },
    {
      "q": "In \"The Muppet Christmas Carol,\" which Muppet plays Bob Cratchit, the kind-hearted clerk who works for Ebenezer Scrooge?",
      "a": "Kermit the Frog",
      "choices": [
        "Kermit the Frog",
        "Fozzie Bear",
        "The Great Gonzo",
        "Kevin the Minion wearing a tiny top hat and yelling \"BANANA!\""
      ]
    },
    {
      "q": "In \"Rise of the Guardians,\" which winter spirit is chosen by the Man in the Moon to join Santa and the other Guardians?",
      "a": "Jack Frost",
      "choices": [
        "Jack Frost",
        "Father Time",
        "The Nutcracker Prince",
        "Buzz Lightyear insisting he can fly to the North Pole"
      ]
    },
    {
      "q": "In \"The Christmas Chronicles,\" what are the names of the brother and sister who accidentally crash Santa's sleigh in Chicago?",
      "a": "Teddy and Kate Pierce",
      "choices": [
        "Teddy and Kate Pierce",
        "Kevin and Megan McCallister",
        "Max and Holly Bennett",
        "Mike Wazowski and Sulley on a Scare Floor field trip"
      ]
    },
    {
      "q": "In Illumination's 2018 movie \"The Grinch,\" what is the name of the oversized reindeer the Grinch recruits to pull his sleigh?",
      "a": "Fred",
      "choices": [
        "Fred",
        "Buster",
        "Barnaby",
        "A shiny Pikachu charging the sleigh with Thunderbolt"
      ]
    },
    {
      "q": "In \"Elf,\" what bottle of topping does Buddy pour generously all over his spaghetti at the Hobbs family breakfast table?",
      "a": "Maple syrup",
      "choices": [
        "Maple syrup",
        "Melted butterscotch",
        "Warm vanilla icing",
        "Patrick Star's secret mayonnaise-and-jellyfish-jam sauce"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what warm drink do the dancing waiters serve to all the children on the train?",
      "a": "Hot chocolate",
      "choices": [
        "Hot chocolate",
        "Warm apple cider",
        "Peppermint eggnog",
        "Yoshi's Super Starfruit Smoothie"
      ]
    },
    {
      "q": "In \"Santa Claus Is Comin' to Town\" (1970), what is the name of the grumpy mayor of Sombertown who outlaws all toys?",
      "a": "Burgermeister Meisterburger",
      "choices": [
        "Burgermeister Meisterburger",
        "Winter Warlock",
        "Governor Grump",
        "A Minecraft Villager who only trades emeralds for dirt"
      ]
    }
  ],
  "songs": [
    {
      "q": "In \"The Twelve Days of Christmas,\" what gift is given on the eighth day?",
      "a": "Eight maids a-milking",
      "choices": [
        "Eight maids a-milking",
        "Eight swans a-swimming",
        "Eight ladies dancing",
        "Eight Creepers a-hissing outside your wooden house"
      ]
    },
    {
      "q": "How many French hens are given on the third day in \"The Twelve Days of Christmas\"?",
      "a": "Three",
      "choices": [
        "Three",
        "Two",
        "Four",
        "Zero, because they cost 10,000 Robux each"
      ]
    },
    {
      "q": "According to \"Jingle Bells,\" what kind of sleigh are we dashing through the snow in?",
      "a": "A one-horse open sleigh",
      "choices": [
        "A one-horse open sleigh",
        "A two-horse silver sleigh",
        "A reindeer-pulled royal sleigh",
        "A Rainbow Road Mario Kart with three red shells"
      ]
    },
    {
      "q": "Originally published in 1857 by James Lord Pierpont, what holiday was \"Jingle Bells\" written for first?",
      "a": "Thanksgiving",
      "choices": [
        "Thanksgiving",
        "New Year's Eve",
        "Valentine's Day",
        "The grand finale of a Fortnite Live Event"
      ]
    },
    {
      "q": "In the song \"Rudolph the Red-Nosed Reindeer,\" what does Santa ask Rudolph to do on one foggy Christmas Eve?",
      "a": "Guide his sleigh tonight",
      "choices": [
        "Guide his sleigh tonight",
        "Ring the silver bells tonight",
        "Deliver the first gift tonight",
        "Use Flash to light up a dark Pokémon cave"
      ]
    },
    {
      "q": "According to the song \"Frosty the Snowman,\" what are Frosty's eyes made out of?",
      "a": "Two eyes made out of coal",
      "choices": [
        "Two eyes made out of coal",
        "Two shiny black buttons",
        "Two polished river pebbles",
        "Two round black LEGO studs stuck on sideways"
      ]
    },
    {
      "q": "In the song \"Frosty the Snowman,\" who yells \"Stop!\" as Frosty runs right down the village square?",
      "a": "A traffic cop",
      "choices": [
        "A traffic cop",
        "A school crossing guard",
        "The town mayor",
        "A crewmate calling an Emergency Meeting in Cafeteria"
      ]
    },
    {
      "q": "In \"Winter Wonderland,\" who do the singers pretend the snowman in the meadow is?",
      "a": "Parson Brown",
      "choices": [
        "Parson Brown",
        "Old Saint Nick",
        "Jack Frost",
        "Donkey making waffles in the morning"
      ]
    },
    {
      "q": "According to \"Jingle Bell Rock,\" what is the right time to \"rock the night away\"?",
      "a": "Jingle bell time",
      "choices": [
        "Jingle bell time",
        "Mistletoe time",
        "Snowfall time",
        "Midnight when a surprise Taylor Swift album drops"
      ]
    },
    {
      "q": "In \"Rockin' Around the Christmas Tree,\" what classic holiday dessert do singers plan to have later on?",
      "a": "Pumpkin pie",
      "choices": [
        "Pumpkin pie",
        "Gingerbread cake",
        "Peppermint bark",
        "Plankton's chum-on-a-stick from the Chum Bucket"
      ]
    },
    {
      "q": "In what European country was the famous Christmas carol \"Silent Night\" first performed in 1818?",
      "a": "Austria",
      "choices": [
        "Austria",
        "Germany",
        "Switzerland",
        "A galaxy far, far away on the snow planet Hoth"
      ]
    },
    {
      "q": "In the traditional carol \"Deck the Halls,\" what are you supposed to deck the halls with?",
      "a": "Boughs of holly",
      "choices": [
        "Boughs of holly",
        "Strings of tinsel",
        "Garlands of pine",
        "100,000 glowing neon signs from a MrBeast studio"
      ]
    },
    {
      "q": "According to the classic song \"Silver Bells,\" where is it Christmas time?",
      "a": "In the city",
      "choices": [
        "In the city",
        "In the meadow",
        "On the mountain",
        "Inside Avengers Tower after Thor breaks the chimney"
      ]
    },
    {
      "q": "In \"Let It Snow! Let It Snow! Let It Snow!,\" what snack does the singer say they have brought?",
      "a": "Some corn for popping",
      "choices": [
        "Some corn for popping",
        "Chestnuts for roasting",
        "Marshmallows for toasting",
        "A Maxim Tomato that Kirby already swallowed whole"
      ]
    },
    {
      "q": "What traditional British dessert do carolers playfully ask for in \"We Wish You a Merry Christmas\"?",
      "a": "Figgy pudding",
      "choices": [
        "Figgy pudding",
        "Plum cake",
        "Mince pie",
        "A duck cake that Bandit accidentally dropped on the floor"
      ]
    },
    {
      "q": "In \"Up on the Housetop,\" who receives a hammer and lots of tacks, plus a ball and a whip that cracks?",
      "a": "Little Will",
      "choices": [
        "Little Will",
        "Little Tim",
        "Little Nell",
        "Rodrick Heffley for his band Löded Diper"
      ]
    },
    {
      "q": "What percussion instrument creates the famous \"clip-clop\" horse-hoof sound in \"Sleigh Ride\"?",
      "a": "Temple blocks (or woodblocks)",
      "choices": [
        "Temple blocks (or woodblocks)",
        "Castanets",
        "Maracas",
        "Two Minions clapping coconuts together off-beat"
      ]
    },
    {
      "q": "What does the Spanish holiday song title \"Feliz Navidad\" mean in English?",
      "a": "Merry Christmas",
      "choices": [
        "Merry Christmas",
        "Happy New Year",
        "Joyful Winter",
        "Gotta Go Fast to the Chili Dog Stand"
      ]
    },
    {
      "q": "According to \"Santa Claus Is Comin' to Town,\" how many times is Santa checking his list?",
      "a": "Twice",
      "choices": [
        "Twice",
        "Three times",
        "Once before takeoff",
        "Every five minutes because Petey the Cat stole the clipboard"
      ]
    },
    {
      "q": "In \"The Christmas Song\" (\"Chestnuts Roasting on an Open Fire\"), who is \"nipping at your nose\"?",
      "a": "Jack Frost",
      "choices": [
        "Jack Frost",
        "Old Man Winter",
        "The North Wind",
        "Olaf trying to figure out what a nose-nip feels like"
      ]
    },
    {
      "q": "According to \"Here Comes Santa Claus,\" what is the name of the street Santa is riding right down?",
      "a": "Santa Claus Lane",
      "choices": [
        "Santa Claus Lane",
        "Candy Cane Way",
        "Mistletoe Avenue",
        "Bowser's Lava Boulevard without a Fire Flower"
      ]
    },
    {
      "q": "In \"You're a Mean One, Mr. Grinch,\" what part of the Grinch is said to be \"full of unwashed socks\"?",
      "a": "His heart",
      "choices": [
        "His heart",
        "His stocking",
        "His sled bag",
        "His Minecraft Ender Chest after a three-hour mining trip"
      ]
    },
    {
      "q": "Which pop superstar co-wrote and sang the 1994 holiday hit \"All I Want for Christmas Is You\"?",
      "a": "Mariah Carey",
      "choices": [
        "Mariah Carey",
        "Whitney Houston",
        "Celine Dion",
        "Squidward Tentacles performing a solo clarinet concert"
      ]
    },
    {
      "q": "In the carol \"Good King Wenceslas,\" on which holiday feast does the king look out over the deep, crisp snow?",
      "a": "The Feast of Stephen",
      "choices": [
        "The Feast of Stephen",
        "Christmas Eve",
        "Twelfth Night",
        "The Grand Opening of Adopt Me Winter Island"
      ]
    },
    {
      "q": "If you add up every single gift given across all 12 verses of \"The Twelve Days of Christmas,\" how many total gifts is it?",
      "a": "364",
      "choices": [
        "364",
        "78",
        "144",
        "More droids than the entire Rebel Alliance can fit on Yavin 4"
      ]
    }
  ],
  "santa": [
    {
      "q": "Two of Santa's reindeer, Donner and Blitzen, have German names. What do their names mean in English?",
      "a": "Thunder and Lightning",
      "choices": [
        "Thunder and Lightning",
        "Snow and Ice",
        "Wind and Frost",
        "Lasagna and Monday Naps (Garfield's translation)"
      ]
    },
    {
      "q": "What makes real reindeer unique among all other members of the deer family?",
      "a": "Both males and females grow antlers",
      "choices": [
        "Both males and females grow antlers",
        "They shed their hooves every spring",
        "They hibernate underground all winter",
        "They secretly take flying lessons from Appa the Sky Bison"
      ]
    },
    {
      "q": "How did the NORAD Tracks Santa tradition accidentally begin in 1955?",
      "a": "A newspaper ad misprinted Santa's phone number as a military hotline",
      "choices": [
        "A newspaper ad misprinted Santa's phone number as a military hotline",
        "A weather satellite spotted an unidentified sleigh over Alaska",
        "A radio host made up a fake radar broadcast as an April Fools' joke",
        "Dr. Doofenshmirtz accidentally aimed his Track-Santa-Inator at the North Pole"
      ]
    },
    {
      "q": "Canada Post assigns a special, real postal code to letters addressed to Santa Claus. What is it?",
      "a": "H0H 0H0",
      "choices": [
        "H0H 0H0",
        "N0P 0L3",
        "S4N 7A0",
        "MY5 73RY (Dipper Pines's secret journal code)"
      ]
    },
    {
      "q": "Before Rudolph became a famous song and TV special, why was he originally created in 1939?",
      "a": "As a free coloring-book story for Montgomery Ward department store",
      "choices": [
        "As a free coloring-book story for Montgomery Ward department store",
        "As a mascot for a New York City Thanksgiving parade float",
        "As a character in a newspaper comic strip about the North Pole",
        "As a marketing stunt by Tom Nook to charge extra bells"
      ]
    },
    {
      "q": "What is Santa Claus called in France?",
      "a": "Père Noël",
      "choices": [
        "Père Noël",
        "Monsieur Hiver",
        "Roi des Neiges",
        "Monsieur Gru and His Festive Minions"
      ]
    },
    {
      "q": "How do real Arctic reindeer eyes adapt to the extreme darkness of winter?",
      "a": "They change color from golden in summer to blue in winter",
      "choices": [
        "They change color from golden in summer to blue in winter",
        "They grow a second set of clear eyelids to block snow glare",
        "They glow bright red at night to help the herd stay together",
        "They flip down tiny night-vision goggles built by Batman"
      ]
    },
    {
      "q": "In the famous 1823 poem 'A Visit from St. Nicholas,' how many reindeer originally pulled Santa's sleigh?",
      "a": "Eight",
      "choices": [
        "Eight",
        "Six",
        "Nine",
        "To infinity and beyond, according to Buzz Lightyear"
      ]
    },
    {
      "q": "Which of Santa's original eight reindeer has a name that is also the English word for a female fox?",
      "a": "Vixen",
      "choices": [
        "Vixen",
        "Prancer",
        "Dancer",
        "Scooby-Doo wearing a reindeer antler headband"
      ]
    },
    {
      "q": "The historical Saint Nicholas, who inspired the legend of Santa Claus, lived in the 4th century in what modern-day country?",
      "a": "Turkey",
      "choices": [
        "Turkey",
        "Norway",
        "Germany",
        "Hyrule, right next door to Link's house"
      ]
    },
    {
      "q": "In North America, wild reindeer are known by what other name?",
      "a": "Caribou",
      "choices": [
        "Caribou",
        "Elk",
        "Moose",
        "Blast-Ended Skrewts, if you ask Hagrid"
      ]
    },
    {
      "q": "Which Arctic region of Finland is home to Rovaniemi, the official hometown of Santa Claus?",
      "a": "Lapland",
      "choices": [
        "Lapland",
        "Greenland",
        "Svalbard",
        "Arendelle, right across the fjord from Elsa's ice palace"
      ]
    },
    {
      "q": "Real reindeer make a loud clicking sound when they walk in the snow. What causes it?",
      "a": "Tendons snapping over bones in their feet",
      "choices": [
        "Tendons snapping over bones in their feet",
        "Hollow ice crystals rattling inside their antlers",
        "Special air sacs popping in their noses",
        "Tiny ninja flip-flops gifted by Master Wu"
      ]
    },
    {
      "q": "Which of Santa's reindeer shares a name with the Roman god of love?",
      "a": "Cupid",
      "choices": [
        "Cupid",
        "Comet",
        "Dasher",
        "Grover Underwood, protector of the wild and tin cans"
      ]
    },
    {
      "q": "The American name 'Santa Claus' evolved from 'Sinterklaas,' a holiday figure from which country?",
      "a": "The Netherlands",
      "choices": [
        "The Netherlands",
        "Switzerland",
        "Denmark",
        "The Mystery Shack, trademarked by Grunkle Stan"
      ]
    },
    {
      "q": "Why do real reindeer have densely packed blood vessels in their noses, sometimes making them look pinkish-red?",
      "a": "To warm up freezing Arctic air before it reaches their lungs",
      "choices": [
        "To warm up freezing Arctic air before it reaches their lungs",
        "To help them smell buried berries through six feet of ice",
        "To signal the leader of the herd during blizzards",
        "To let Anger from Inside Out steam up their noses"
      ]
    },
    {
      "q": "Instead of milk and cookies, what traditional baked treat do many children in the United Kingdom leave out for Father Christmas?",
      "a": "Mince pies",
      "choices": [
        "Mince pies",
        "Scones with clotted cream",
        "Gingerbread muffins",
        "A triple-decker Scooby Snack sandwich made by Shaggy"
      ]
    },
    {
      "q": "What is Santa Claus called in Italy?",
      "a": "Babbo Natale",
      "choices": [
        "Babbo Natale",
        "Signor Neve",
        "Papa Festa",
        "Bowser in a red velvet racing suit"
      ]
    },
    {
      "q": "Which company's 1930s magazine ads by artist Haddon Sundblom helped cement the modern image of a rosy-cheeked Santa in a red suit?",
      "a": "Coca-Cola",
      "choices": [
        "Coca-Cola",
        "Hershey's",
        "Campbell's Soup",
        "Dude Perfect's North Pole Trick Shot Studios"
      ]
    },
    {
      "q": "Which American professor is most famously credited with writing the 1823 poem ''Twas the Night Before Christmas'?",
      "a": "Clement Clarke Moore",
      "choices": [
        "Clement Clarke Moore",
        "Washington Irving",
        "Charles Dickens",
        "Snoopy typing furiously on top of his doghouse"
      ]
    },
    {
      "q": "Santa's nickname 'Kris Kringle' comes from the German word 'Christkindl.' What does 'Christkindl' mean?",
      "a": "Christ Child",
      "choices": [
        "Christ Child",
        "Christmas Bell",
        "Winter King",
        "What's Up, Doc, according to Bugs Bunny"
      ]
    },
    {
      "q": "Which of Santa's reindeer shares a name with a ball of ice and dust that orbits the Sun?",
      "a": "Comet",
      "choices": [
        "Comet",
        "Blitzen",
        "Dasher",
        "Yahaha, the hidden Korok under a rock"
      ]
    },
    {
      "q": "Real reindeer are surprisingly speedy! About how fast can an adult reindeer sprint when escaping predators?",
      "a": "Up to 50 miles per hour",
      "choices": [
        "Up to 50 miles per hour",
        "Up to 15 miles per hour",
        "Up to 95 miles per hour",
        "Up to the speed of a Mario Kart Blue Shell on lap three"
      ]
    },
    {
      "q": "Because male reindeer shed their antlers in late autumn while females keep theirs through winter, what do scientists joke about Santa's antlered sleigh team?",
      "a": "All of Santa's reindeer are probably female",
      "choices": [
        "All of Santa's reindeer are probably female",
        "Santa glues wooden antlers onto his reindeer in December",
        "Santa only recruits baby reindeer under one year old",
        "Dumbledore uses a Transfiguration spell to keep their antlers on"
      ]
    },
    {
      "q": "According to the classic legend of Saint Nicholas, what did he toss down a poor family's chimney that landed inside drying stockings?",
      "a": "Bags of gold coins",
      "choices": [
        "Bags of gold coins",
        "Sweet oranges and walnuts",
        "Silver bells and wool mittens",
        "Tiny fedoras left behind by Perry the Platypus"
      ]
    }
  ],
  "traditions": [
    {
      "q": "Thanks to a famous 1974 marketing campaign, millions of families in Japan order what fast-food meal for Christmas dinner?",
      "a": "KFC fried chicken",
      "choices": [
        "KFC fried chicken",
        "McDonald's cheeseburgers",
        "Domino's pepperoni pizza",
        "A giant bucket of Mr. Ping's secret-ingredient noodle soup"
      ]
    },
    {
      "q": "Which European country is widely credited with starting the modern tradition of bringing an evergreen Christmas tree indoors in the 1500s?",
      "a": "Germany",
      "choices": [
        "Germany",
        "Scotland",
        "Ireland",
        "The Fire Nation, right after Uncle Iroh finishes his jasmine tea"
      ]
    },
    {
      "q": "In Mexico, what is the nine-night December celebration that re-enacts Mary and Joseph's search for shelter and ends with breaking a star-shaped piñata?",
      "a": "Las Posadas",
      "choices": [
        "Las Posadas",
        "Cinco de Mayo",
        "Día de los Muertos",
        "The Tournament of Elements hosted by Kai the Red Ninja"
      ]
    },
    {
      "q": "In Iceland, 'Jólabókaflóð' translates to 'Christmas Book Flood.' What do people traditionally do on Christmas Eve during this cozy custom?",
      "a": "Exchange books and spend the night reading with hot chocolate",
      "choices": [
        "Exchange books and spend the night reading with hot chocolate",
        "Donate old encyclopedias to build a giant library tree",
        "Write holiday stories and float them down icy rivers",
        "Give Dobby a single mismatched sock and watch him celebrate"
      ]
    },
    {
      "q": "According to an old Norwegian folklore tradition, what household item do people hide on Christmas Eve so mischievous spirits and witches can't steal it?",
      "a": "Brooms",
      "choices": [
        "Brooms",
        "Silver spoons",
        "Teapots",
        "Mabel Pines's grappling hook and glitter cannon"
      ]
    },
    {
      "q": "In Italy, children wait for gifts on January 6 (Epiphany) from La Befana. Who is La Befana?",
      "a": "A kind old witch who flies on a broomstick",
      "choices": [
        "A kind old witch who flies on a broomstick",
        "A cheerful baker who rides a white donkey",
        "A snow queen who sails a glass gondola",
        "Kevin the Minion wearing a fake white beard and shouting \"Banana\""
      ]
    },
    {
      "q": "On December 13 in Sweden, children celebrate St. Lucia Day by wearing white robes and what iconic headpiece?",
      "a": "A crown of candles",
      "choices": [
        "A crown of candles",
        "A wreath of holly berries",
        "A tall red wool cone hat",
        "Sheriff Woody's cowboy hat with a snake in the boot"
      ]
    },
    {
      "q": "At British Christmas dinners, guests pull apart cardboard tubes called Christmas crackers that pop open to reveal a joke, a tiny toy, and what wearable item?",
      "a": "A colorful paper crown",
      "choices": [
        "A colorful paper crown",
        "A clip-on bow tie",
        "A felt elf hat",
        "Percy Jackson's bronze sword disguised as a ballpoint pen"
      ]
    },
    {
      "q": "In Caracas, Venezuela, streets are closed to cars on Christmas mornings so families can travel to church in what unusual way?",
      "a": "On roller skates",
      "choices": [
        "On roller skates",
        "On pogo sticks",
        "In horse-drawn canoes",
        "On Yoshi's back while dodging red shells"
      ]
    },
    {
      "q": "Because Australia is in the Southern Hemisphere, what season is it there on December 25?",
      "a": "Summer",
      "choices": [
        "Summer",
        "Spring",
        "Autumn",
        "Olaf's favorite season, \"Puddle Time\""
      ]
    },
    {
      "q": "The city of San Fernando in the Philippines is famous for its dazzling December festival celebrating massive, colorful star-shaped lanterns called what?",
      "a": "Parols",
      "choices": [
        "Parols",
        "Origami stars",
        "Pinwheels",
        "Core Memory Orbs straight from Joy's headquarters"
      ]
    },
    {
      "q": "Based on a folktale about a poor family whose tree was magically turned to silver and gold, what surprising ornament is considered good luck on Ukrainian Christmas trees?",
      "a": "A spider web",
      "choices": [
        "A spider web",
        "A tiny wooden shoe",
        "A glass pickle",
        "An ACME giant magnet ordered by Wile E. Coyote"
      ]
    },
    {
      "q": "In New Zealand, the coastal Pōhutukawa tree is known as the 'New Zealand Christmas tree' because of what feature it shows every December?",
      "a": "Bright crimson-red blossoms",
      "choices": [
        "Bright crimson-red blossoms",
        "Snow-white pinecones",
        "Peppermint-scented bark",
        "Five-star island ratings personally stamped by Isabelle"
      ]
    },
    {
      "q": "Reflecting its long seafaring history, Greece has a traditional Christmas custom of decorating model wooden what with lights?",
      "a": "Boats",
      "choices": [
        "Boats",
        "Windmills",
        "Chariots",
        "Mystery Machines parked right next to the fireplace"
      ]
    },
    {
      "q": "During Poland's Wigilia (Christmas Eve) dinner, why do families traditionally set one extra empty place at the table?",
      "a": "To welcome an unexpected guest or remember loved ones",
      "choices": [
        "To welcome an unexpected guest or remember loved ones",
        "To leave room for the family cat to eat fish",
        "To hold a bowl of melting snow for good weather",
        "To give Odie a spot after he knocks over the gravy boat"
      ]
    },
    {
      "q": "In the Netherlands, how does Sinterklaas traditionally arrive in mid-November to kick off the holiday season?",
      "a": "By steamboat from Spain",
      "choices": [
        "By steamboat from Spain",
        "By hot-air balloon from Belgium",
        "By express train from Switzerland",
        "By backyard roller coaster built by Phineas and Ferb"
      ]
    },
    {
      "q": "In France, families traditionally finish their Christmas Eve feast with a 'Bûche de Noël.' What is this famous dessert shaped to look like?",
      "a": "A wooden Yule log",
      "choices": [
        "A wooden Yule log",
        "The Eiffel Tower",
        "A giant snow globe",
        "Rex the Dinosaur trying not to knock over the Christmas tree"
      ]
    },
    {
      "q": "In the United Kingdom, Canada, and Australia, what is December 26 traditionally called?",
      "a": "Boxing Day",
      "choices": [
        "Boxing Day",
        "Wrapping Day",
        "Leftovers Day",
        "Rabbit Season, according to Daffy Duck"
      ]
    },
    {
      "q": "In Spain, while some gifts are opened on Christmas, which January 6 holiday is traditionally the biggest day for children to receive presents?",
      "a": "Three Kings Day",
      "choices": [
        "Three Kings Day",
        "Twelfth Night Eve",
        "Winter Solstice Day",
        "Hyrule Castle Day, declared by Princess Zelda"
      ]
    },
    {
      "q": "Instead of just one Santa Claus, Icelandic folklore features 13 mischievous holiday pranksters who visit children one by one before Christmas. What are they called?",
      "a": "The Yule Lads",
      "choices": [
        "The Yule Lads",
        "The Frost Trolls",
        "The Snow Sprites",
        "Vector and twelve clones committing crimes with direction and magnitude"
      ]
    },
    {
      "q": "The bright red holiday plant known in English as the poinsettia is native to Mexico, where it is called 'Flor de Nochebuena.' What does that name mean?",
      "a": "Christmas Eve Flower",
      "choices": [
        "Christmas Eve Flower",
        "Star of the Desert",
        "Winter Flame Leaf",
        "Sokka's Boomerang Blossom, because it always comes back"
      ]
    },
    {
      "q": "Which country invented the printed Advent calendar with little numbered doors to count down the days until Christmas?",
      "a": "Germany",
      "choices": [
        "Germany",
        "France",
        "Austria",
        "The Nightmare Realm, designed by Bill Cipher"
      ]
    },
    {
      "q": "In the famous Australian Christmas song 'Six White Boomers,' what native Australian animals pull Santa's sleigh in the summer heat?",
      "a": "Kangaroos",
      "choices": [
        "Kangaroos",
        "Koalas",
        "Emus",
        "Charlie Brown's beagle squad in tiny sunglasses"
      ]
    },
    {
      "q": "Every December since 1966, the Swedish town of Gävle builds a giant 42-foot-tall holiday statue made of straw. What animal is it?",
      "a": "A goat",
      "choices": [
        "A goat",
        "A reindeer",
        "A polar bear",
        "A giant Bat-Signal polished daily by Alfred Pennyworth"
      ]
    },
    {
      "q": "In a quirky holiday game popular in the American Midwest, what green ornament is hidden in the Christmas tree for the first finder to win a prize?",
      "a": "A pickle",
      "choices": [
        "A pickle",
        "A frog",
        "A pear",
        "Lloyd Garmadon, the Green Ninja, hiding in plain sight"
      ]
    }
  ],
  "treats": [
    {
      "q": "In France, the traditional Christmas cake called Bûche de Noël is shaped and decorated to look like what?",
      "a": "A frosted Yule log",
      "choices": [
        "A frosted Yule log",
        "A snowy mountain chalet",
        "A golden holiday sleigh",
        "A giant slice of Remy’s ratatouille"
      ]
    },
    {
      "q": "Panettone, a tall, dome-shaped Christmas sweet bread studded with raisins and candied citrus peel, comes from which country?",
      "a": "Italy",
      "choices": [
        "Italy",
        "Spain",
        "Austria",
        "The Candy Kingdom from Adventure Time"
      ]
    },
    {
      "q": "What traditional German Christmas bread is packed with dried fruit, marzipan, and spices, then coated in powdered sugar?",
      "a": "Stollen",
      "choices": [
        "Stollen",
        "Brioche",
        "Challah",
        "Jake the Dog’s Bacon Pancakes"
      ]
    },
    {
      "q": "Why do bakers use royal icing instead of regular buttercream frosting to glue gingerbread houses together?",
      "a": "It dries rock-hard like edible cement",
      "choices": [
        "It dries rock-hard like edible cement",
        "It stays soft so walls can bend",
        "It melts smoothly in the oven",
        "It contains Fix-It Felix’s golden hammer glue"
      ]
    },
    {
      "q": "Which thick, dark syrup gives traditional gingerbread cookies their deep brown color and rich, slightly smoky sweetness?",
      "a": "Molasses",
      "choices": [
        "Molasses",
        "Maple syrup",
        "Corn syrup",
        "Elixir from Clash Royale"
      ]
    },
    {
      "q": "Which warm, aromatic spice is traditionally freshly grated on top of a cup of holiday eggnog?",
      "a": "Nutmeg",
      "choices": [
        "Nutmeg",
        "Cardamom",
        "Allspice",
        "Crushed-up Rare Candy from Pokémon"
      ]
    },
    {
      "q": "According to popular holiday history, a 17th-century German choirmaster bent white sugar sticks into hooks to resemble what?",
      "a": "A shepherd’s crook",
      "choices": [
        "A shepherd’s crook",
        "A winter icicle",
        "A sleigh runner",
        "Subway Surfers’ Jake’s curved hoverboard"
      ]
    },
    {
      "q": "Gingerbread houses became wildly popular in Germany during the 1800s after the Brothers Grimm published which fairy tale?",
      "a": "Hansel and Gretel",
      "choices": [
        "Hansel and Gretel",
        "Snow White and the Seven Dwarfs",
        "The Elves and the Shoemaker",
        "The Legend of GingerBrave’s Great Escape"
      ]
    },
    {
      "q": "Why do fresh cranberries bounce when dropped and float in flooded harvest bogs?",
      "a": "They have tiny air pockets inside them",
      "choices": [
        "They have tiny air pockets inside them",
        "Their skins are coated in natural wax",
        "They contain hollow woody seeds",
        "They are secretly Angry Birds waiting to launch"
      ]
    },
    {
      "q": "Before roasting whole chestnuts over an open fire or in an oven, why must cooks cut an X into each shell?",
      "a": "To keep steam from making them burst",
      "choices": [
        "To keep steam from making them burst",
        "To help the salty butter soak inside",
        "To let the outer shell turn bright red",
        "So a Minecraft Creeper doesn’t spawn inside"
      ]
    },
    {
      "q": "In the song \"We Wish You a Merry Christmas,\" traditional British figgy pudding is actually closer to what type of dessert?",
      "a": "A dense, steamed fruitcake",
      "choices": [
        "A dense, steamed fruitcake",
        "A chilled vanilla custard",
        "A crispy pastry tart",
        "Willy Wonka’s Three-Course Dinner Chewing Gum"
      ]
    },
    {
      "q": "In many Mexican and Latin American families, holiday tamales are made from seasoned masa dough and steamed inside what?",
      "a": "Dried corn husks or banana leaves",
      "choices": [
        "Dried corn husks or banana leaves",
        "Flaky puff pastry sheets",
        "Crisp baked flour tortillas",
        "Michelangelo’s leftover pizza boxes"
      ]
    },
    {
      "q": "During Hanukkah, crispy golden pancakes called latkes are made from shredded potatoes and fried in oil to symbolize what?",
      "a": "The temple oil that burned for eight days",
      "choices": [
        "The temple oil that burned for eight days",
        "The golden coins shared with neighbors",
        "The warm winter sun returning early",
        "Flint Lockwood’s pancake rainstorm in Swallow Falls"
      ]
    },
    {
      "q": "During Hanukkah, foil-wrapped chocolate candies shaped like coins are called what?",
      "a": "Gelt",
      "choices": [
        "Gelt",
        "Sufganiyot",
        "Rugelach",
        "Robux from a Roblox Tycoon"
      ]
    },
    {
      "q": "Modern British Christmas mince pies are filled with spiced dried fruits and apples, but centuries ago they also contained what?",
      "a": "Chopped meat such as beef or mutton",
      "choices": [
        "Chopped meat such as beef or mutton",
        "Roasted pumpkin and maple butter",
        "Sweetened ricotta and pistachio cream",
        "Minecraft Suspicious Stew"
      ]
    },
    {
      "q": "Classic holiday peppermint bark is typically made by layering dark chocolate, white chocolate, and what crunchy topping?",
      "a": "Crushed candy canes",
      "choices": [
        "Crushed candy canes",
        "Toasted slivered almonds",
        "Crystallized ginger bits",
        "Pac-Man’s glowing Power Pellets"
      ]
    },
    {
      "q": "Despite their name, the traditional \"sugar plums\" mentioned in \"The Night Before Christmas\" were originally made from what?",
      "a": "Sugar-coated seeds, nuts, or spices",
      "choices": [
        "Sugar-coated seeds, nuts, or spices",
        "Freeze-dried purple orchard plums",
        "Marshmallow cubes rolled in purple sugar",
        "Willy Wonka’s Snozzberries"
      ]
    },
    {
      "q": "What is traditional holiday wassail, the festive drink celebrated in the carol \"Here We Come A-Wassailing\"?",
      "a": "A hot spiced apple cider punch",
      "choices": [
        "A hot spiced apple cider punch",
        "A thick salted caramel milkshake",
        "A frothy whipped peppermint cocoa",
        "A Fizzy Lifting Drink from Wonka’s factory"
      ]
    },
    {
      "q": "Because Christmas falls in summer in Australia and New Zealand, many families celebrate with pavlova, a crisp meringue dessert topped with what?",
      "a": "Whipped cream and fresh fruit",
      "choices": [
        "Whipped cream and fresh fruit",
        "Hot fudge and roasted chestnuts",
        "Caramel sauce and crushed pretzels",
        "Lou’s icy snow cones from Brawl Stars"
      ]
    },
    {
      "q": "In Mexico and Spain, families slice a ring-shaped sweet bread called Rosca de Reyes on January 6th to see who finds what hidden inside?",
      "a": "A tiny figurine of Baby Jesus",
      "choices": [
        "A tiny figurine of Baby Jesus",
        "A whole roasted almond",
        "A shiny silver lucky coin",
        "A miniature Lightning McQueen toy car"
      ]
    },
    {
      "q": "The cocoa powder used to make hot chocolate comes from roasting and grinding the beans of which tropical tree?",
      "a": "The cacao tree",
      "choices": [
        "The cacao tree",
        "The carob tree",
        "The nutmeg tree",
        "Dark Cacao Cookie’s royal orchard"
      ]
    },
    {
      "q": "Why can a traditional holiday fruitcake stay fresh for months without spoiling?",
      "a": "High sugar and dried fruit lock out moisture",
      "choices": [
        "High sugar and dried fruit lock out moisture",
        "Baking it in tin cans removes all air",
        "Freezing the batter kills every yeast cell",
        "It was preserved aboard the Axiom in WALL-E"
      ]
    },
    {
      "q": "Which expensive spice gives Swedish Saint Lucia Christmas buns (Lussekatter) their bright golden-yellow color?",
      "a": "Saffron",
      "choices": [
        "Saffron",
        "Turmeric",
        "Ginger",
        "Golden Apple dust from Minecraft"
      ]
    },
    {
      "q": "Thanks to a famous 1974 marketing campaign, millions of families in Japan pre-order what unexpected meal for Christmas dinner?",
      "a": "A bucket of KFC fried chicken",
      "choices": [
        "A bucket of KFC fried chicken",
        "A giant platter of tempura shrimp",
        "A boxed bento of teriyaki salmon",
        "A raining cheeseburger from the FLDSMDFR"
      ]
    },
    {
      "q": "Marzipan, the sweet, moldable paste often sculpted into miniature fruits or baked inside European holiday pastries, is made primarily from sugar and what ground ingredient?",
      "a": "Almonds",
      "choices": [
        "Almonds",
        "Hazelnuts",
        "Walnuts",
        "Ground-up Pokémon Lava Cookies"
      ]
    }
  ],
  "winter": [
    {
      "q": "Because of the way water molecules bond when they freeze, every natural snow crystal forms with how many sides?",
      "a": "6",
      "choices": [
        "6",
        "8",
        "5",
        "100, just like a Roblox Obby"
      ]
    },
    {
      "q": "At standard sea-level air pressure, at what temperature does pure liquid water freeze into solid ice?",
      "a": "32°F (0°C)",
      "choices": [
        "32°F (0°C)",
        "0°F (-18°C)",
        "28°F (-2°C)",
        "Whatever temperature Frozone’s super suit is set to"
      ]
    },
    {
      "q": "In the Northern Hemisphere, the Winter Solstice around December 21 marks what astronomical event?",
      "a": "The shortest day and longest night of the year",
      "choices": [
        "The shortest day and longest night of the year",
        "The exact midpoint of the winter season",
        "The day Earth is farthest from the Sun",
        "The day the Ice King steals the Sun"
      ]
    },
    {
      "q": "Polar bears look white because of their clear, hollow fur, but what color is the skin underneath to help absorb heat from the Sun?",
      "a": "Black",
      "choices": [
        "Black",
        "Pale pink",
        "Silvery gray",
        "Neon green like Mike Wazowski"
      ]
    },
    {
      "q": "Why will you never see a wild polar bear hunting a wild penguin?",
      "a": "Polar bears live in the Arctic and penguins live in the Southern Hemisphere",
      "choices": [
        "Polar bears live in the Arctic and penguins live in the Southern Hemisphere",
        "Penguins swim too fast for polar bears to catch",
        "Polar bears hibernate during the entire penguin season",
        "Dory forgot to give them directions to each other"
      ]
    },
    {
      "q": "What causes the glowing green, pink, and purple ribbons of the Aurora Borealis (Northern Lights) in the winter sky?",
      "a": "Charged particles from the Sun colliding with Earth’s atmosphere",
      "choices": [
        "Charged particles from the Sun colliding with Earth’s atmosphere",
        "Sunlight reflecting off giant floating Arctic icebergs",
        "Static electricity building up inside winter snowstorms",
        "Vanellope von Schweetz glitching across the night sky"
      ]
    },
    {
      "q": "What is the difference between sleet and freezing rain?",
      "a": "Sleet freezes into ice pellets before hitting the ground, while freezing rain freezes on contact",
      "choices": [
        "Sleet freezes into ice pellets before hitting the ground, while freezing rain freezes on contact",
        "Sleet only falls at night, while freezing rain falls during the day",
        "Sleet is made of salt water, while freezing rain is made of fresh water",
        "Sleet is cast by the Clash Royale Ice Wizard, while freezing rain is a Freeze Spell"
      ]
    },
    {
      "q": "Roughly what fraction of a floating iceberg sits hidden beneath the ocean’s surface?",
      "a": "About 90 percent",
      "choices": [
        "About 90 percent",
        "About 50 percent",
        "About 25 percent",
        "Only the part where Bruce the shark hides"
      ]
    },
    {
      "q": "Known as the \"unicorn of the sea,\" the Arctic narwhal’s long spiral tusk is actually what body part?",
      "a": "An overgrown front tooth",
      "choices": [
        "An overgrown front tooth",
        "A hardened bone horn",
        "A fused cartilage fin",
        "A frozen Mater tow hook"
      ]
    },
    {
      "q": "During the brutal Antarctic winter, which parent balances the single Emperor penguin egg on top of its feet for about two months to keep it warm?",
      "a": "The father",
      "choices": [
        "The father",
        "The mother",
        "Both parents switch every hour",
        "Master Splinter while training the Ninja Turtles"
      ]
    },
    {
      "q": "How does wind chill make a freezing winter day feel even colder to your skin?",
      "a": "Blowing wind strips away the thin layer of warm air around your body",
      "choices": [
        "Blowing wind strips away the thin layer of warm air around your body",
        "Moving air turns water vapor directly into dry ice",
        "Strong gusts lower the actual temperature measured by a thermometer",
        "Gale from Brawl Stars is aiming his snowblower at you"
      ]
    },
    {
      "q": "In the Winter Olympic sport of curling, why do players vigorously sweep the ice in front of the sliding granite stone with brooms?",
      "a": "To slightly melt the ice, reducing friction so the stone glides farther and straighter",
      "choices": [
        "To slightly melt the ice, reducing friction so the stone glides farther and straighter",
        "To brush away loose snowflakes that blow onto the rink",
        "To carve deep grooves that stop the stone immediately",
        "To polish the ice for Radiator Springs’ winter drift race"
      ]
    },
    {
      "q": "Which North American mammal is a \"true hibernator\" whose body temperature drops to near freezing and heart rate slows to just a few beats per minute all winter?",
      "a": "The groundhog",
      "choices": [
        "The groundhog",
        "The red fox",
        "The gray wolf",
        "Snorlax blocking Route 12"
      ]
    },
    {
      "q": "How does the Arctic fox camouflage itself as the seasons change from summer to winter?",
      "a": "Its brown summer fur sheds and grows back thick and white",
      "choices": [
        "Its brown summer fur sheds and grows back thick and white",
        "It rolls in powdery snow to coat its dark fur",
        "Its skin changes color instantly like a chameleon",
        "It equips a rare winter skin in Brookhaven"
      ]
    },
    {
      "q": "Why are evergreen conifers like pine and spruce trees able to keep their needles all winter without freezing?",
      "a": "Their narrow needles have a waxy coating that holds in water",
      "choices": [
        "Their narrow needles have a waxy coating that holds in water",
        "Their roots pump warm underground water up the trunk",
        "Their bark generates heat like a wooden blanket",
        "They are built in a Minecraft Snowy Taiga biome"
      ]
    },
    {
      "q": "What makes reindeer (also called caribou) unique among all species of deer in the world?",
      "a": "Both males and females grow antlers",
      "choices": [
        "Both males and females grow antlers",
        "Their antlers never fall off and grow forever",
        "Only baby calves grow antlers in winter",
        "Their antlers double as Pac-Man maze walls"
      ]
    },
    {
      "q": "To be officially classified as a blizzard by the National Weather Service, a snowstorm must last at least 3 hours and have what?",
      "a": "Winds of 35 mph or higher and visibility under a quarter mile",
      "choices": [
        "Winds of 35 mph or higher and visibility under a quarter mile",
        "At least 24 inches of snowfall and temperatures below zero",
        "Thunder, lightning, and hail mixed with freezing rain",
        "Frost Queen Cookie casting a map-wide freeze"
      ]
    },
    {
      "q": "Even though individual ice crystals are clear, why does a blanket of fresh snow look bright white?",
      "a": "Countless crystal surfaces scatter and reflect all colors of sunlight equally",
      "choices": [
        "Countless crystal surfaces scatter and reflect all colors of sunlight equally",
        "Frozen air bubbles inside snow glow under winter clouds",
        "Cold temperatures bleach the blue color out of rainwater",
        "The Abominable Snowman painted it so nobody eats the yellow snow"
      ]
    },
    {
      "q": "What is a glacier?",
      "a": "A massive, slow-moving river of compacted snow and ice",
      "choices": [
        "A massive, slow-moving river of compacted snow and ice",
        "A frozen lake that melts completely every July",
        "A tall pillar of icicles hanging from a mountain cliff",
        "A giant Avalugg sliding down a snowy hill"
      ]
    },
    {
      "q": "How do wide, flat snowshoes keep hikers from sinking up to their knees in deep snow?",
      "a": "They spread a person’s weight over a larger surface area",
      "choices": [
        "They spread a person’s weight over a larger surface area",
        "They heat up the snow underneath to form an icy crust",
        "They trap pockets of warm air like inflatable rafts",
        "They activate Dash’s super-speed from The Incredibles"
      ]
    },
    {
      "q": "In the far northern tundra, what is the name for ground that stays completely frozen for at least two years in a row?",
      "a": "Permafrost",
      "choices": [
        "Permafrost",
        "Rime ice",
        "Glacial drift",
        "Minecraft Powder Snow"
      ]
    },
    {
      "q": "Which challenging Winter Olympic sport combines cross-country skiing with target shooting?",
      "a": "Biathlon",
      "choices": [
        "Biathlon",
        "Nordic combined",
        "Skeleton",
        "Slingshot Snowball Launching from Angry Birds"
      ]
    },
    {
      "q": "Why do road crews spread rock salt on snowy winter streets?",
      "a": "Salt lowers the freezing point of water so ice melts at colder temperatures",
      "choices": [
        "Salt lowers the freezing point of water so ice melts at colder temperatures",
        "Salt absorbs sunlight and heats up the asphalt like a stove",
        "Salt reacts with snow to create warm steam",
        "Chef Gusteau said every road needs a little seasoning"
      ]
    },
    {
      "q": "How does \"lake-effect snow\" dump huge amounts of snow on cities near the Great Lakes?",
      "a": "Freezing Arctic air picks up warm moisture over unfrozen lakes and drops it as snow on shore",
      "choices": [
        "Freezing Arctic air picks up warm moisture over unfrozen lakes and drops it as snow on shore",
        "High waves splash onto freezing beaches and instantly turn into snowflakes",
        "Frozen lake ice cracks and sends clouds of frost into the sky",
        "WALL-E accidentally compacted a whole cloud of snowflakes"
      ]
    },
    {
      "q": "What is the real scientific reason Earth experiences winter in the Northern Hemisphere during December?",
      "a": "Earth’s axis is tilted away from the Sun, making sunlight less direct",
      "choices": [
        "Earth’s axis is tilted away from the Sun, making sunlight less direct",
        "Earth moves millions of miles farther away from the Sun in December",
        "The Moon blocks part of the Sun’s warmth during winter months",
        "Syndrome aimed a giant freeze ray at the North Pole"
      ]
    }
  ],
  "stories": [
    {
      "q": "In Charles Dickens’s \"A Christmas Carol,\" whose ghost visits Ebenezer Scrooge first wearing heavy chains forged of cashboxes and ledgers?",
      "a": "Jacob Marley",
      "choices": [
        "Jacob Marley",
        "Bob Cratchit",
        "Mr. Fezziwig",
        "Captain Underpants in a bathmat cape"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" who is Scrooge’s cheerful nephew who invites him to Christmas dinner every single year?",
      "a": "Fred",
      "choices": [
        "Fred",
        "Peter",
        "Timothy",
        "Goofy holding a slightly melted fruitcake"
      ]
    },
    {
      "q": "Which spirit in \"A Christmas Carol\" never speaks a single word and only points silently with a bony hand?",
      "a": "The Ghost of Christmas Yet to Come",
      "choices": [
        "The Ghost of Christmas Yet to Come",
        "The Ghost of Christmas Past",
        "The Ghost of Christmas Present",
        "Gromit silently judging Wallace’s cheese choices"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" what is the name of Scrooge’s jolly former boss who threw a lively holiday party when Scrooge was young?",
      "a": "Mr. Fezziwig",
      "choices": [
        "Mr. Fezziwig",
        "Mr. Bumble",
        "Mr. Pickwick",
        "Mr. Wolf from The Bad Guys planning a cookie heist"
      ]
    },
    {
      "q": "Who is traditionally credited with writing the famous 1823 poem \"A Visit from St. Nicholas,\" better known as \"The Night Before Christmas\"?",
      "a": "Clement Clarke Moore",
      "choices": [
        "Clement Clarke Moore",
        "Hans Christian Andersen",
        "Robert Louis Stevenson",
        "Donald Duck quacking furiously at a typewriter"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what sweet treats dance in the sleeping children’s heads?",
      "a": "Sugar-plums",
      "choices": [
        "Sugar-plums",
        "Peppermint sticks",
        "Gingerbread stars",
        "Paddington’s emergency marmalade sandwiches"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what gesture does St. Nicholas make right before rising back up the chimney?",
      "a": "He lays a finger aside of his nose and gives a nod",
      "choices": [
        "He lays a finger aside of his nose and gives a nod",
        "He tips his fur cap and clicks his boots twice",
        "He rings a tiny brass bell three times",
        "He does a Rocket League flip-reset off the fireplace mantel"
      ]
    },
    {
      "q": "In Dr. Seuss’s book \"How the Grinch Stole Christmas!,\" what is the name of the mountain north of Whoville where the Grinch lives?",
      "a": "Mount Crumpit",
      "choices": [
        "Mount Crumpit",
        "Mount Frostbite",
        "Mount Shiverpeak",
        "Jade Mountain from Wings of Fire"
      ]
    },
    {
      "q": "In Dr. Seuss’s \"How the Grinch Stole Christmas!,\" how many sizes does the Grinch’s heart grow on Christmas morning?",
      "a": "Three sizes",
      "choices": [
        "Three sizes",
        "Two sizes",
        "Five sizes",
        "Seven sizes after Baymax inflates it with a tire pump"
      ]
    },
    {
      "q": "Who wrote and illustrated the Caldecott Medal-winning picture book \"The Polar Express\"?",
      "a": "Chris Van Allsburg",
      "choices": [
        "Chris Van Allsburg",
        "Jan Brett",
        "Maurice Sendak",
        "Emmet from The Lego Movie following the instruction manual"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what does the young narrator ask Santa for as the first gift of Christmas?",
      "a": "A silver bell from Santa’s sleigh",
      "choices": [
        "A silver bell from Santa’s sleigh",
        "A golden pocket watch",
        "A miniature brass train whistle",
        "A Final Smash ball from Super Smash Bros"
      ]
    },
    {
      "q": "In \"The Nutcracker\" story and ballet, how does Clara help the Nutcracker defeat the Mouse King?",
      "a": "She throws her slipper at the Mouse King",
      "choices": [
        "She throws her slipper at the Mouse King",
        "She rings a magic bell to freeze his army",
        "She traps him under a glass cake dome",
        "She teams up with Jerry to drop an anvil on Tom instead"
      ]
    },
    {
      "q": "In \"The Nutcracker,\" who gives Clara the wooden nutcracker at the Christmas Eve party?",
      "a": "Her godfather, Herr Drosselmeyer",
      "choices": [
        "Her godfather, Herr Drosselmeyer",
        "Her older brother, Fritz",
        "The Prince of the Land of Sweets",
        "Bruno from Encanto, even though nobody talks about it"
      ]
    },
    {
      "q": "In O. Henry’s classic short story \"The Gift of the Magi,\" what does Della sell so she can buy a platinum watch chain for her husband Jim?",
      "a": "Her long brown hair",
      "choices": [
        "Her long brown hair",
        "Her grandmother’s pearl locket",
        "Her silver music box",
        "Her rare Splatoon gold paint roller"
      ]
    },
    {
      "q": "In \"The Gift of the Magi,\" what Christmas present does Jim buy for Della after selling his prized gold pocket watch?",
      "a": "A set of jeweled combs for her hair",
      "choices": [
        "A set of jeweled combs for her hair",
        "A velvet winter cloak",
        "A pair of embroidered silk gloves",
        "A matching pair of Fall Guys bean costumes"
      ]
    },
    {
      "q": "In Barbara Robinson’s hilarious book \"The Best Christmas Pageant Ever,\" what is the last name of the six unruly siblings who take over the church pageant?",
      "a": "The Herdmans",
      "choices": [
        "The Herdmans",
        "The Bradleys",
        "The Penderwicks",
        "The Madrigals after Casita starts tossing ornaments"
      ]
    },
    {
      "q": "In C.S. Lewis’s \"The Lion, the Witch and the Wardrobe,\" what curse has the White Witch placed on Narnia?",
      "a": "It is always winter, but never Christmas",
      "choices": [
        "It is always winter, but never Christmas",
        "Snow falls upward and melts before midnight",
        "Every clock stops on December 24",
        "Everyone has to wait in line at Zootopia’s sloth-run DMV"
      ]
    },
    {
      "q": "In \"The Lion, the Witch and the Wardrobe,\" what magical gift does Father Christmas give to Lucy Pevensie?",
      "a": "A bottle of healing cordial and a small dagger",
      "choices": [
        "A bottle of healing cordial and a small dagger",
        "A silver compass and a warm fur cloak",
        "An ivory hunting horn and a quiver of arrows",
        "Toothless’s spare tail fin from How to Train Your Dragon"
      ]
    },
    {
      "q": "In Margery Williams’s \"The Velveteen Rabbit,\" how does the wise Skin Horse say a toy becomes truly \"Real\"?",
      "a": "When a child loves it for a long, long time",
      "choices": [
        "When a child loves it for a long, long time",
        "When a star shines through the nursery window on Christmas Eve",
        "When it is sewn with golden thread by a master toymaker",
        "When Mickey Mouse waves a giant foam glove at it"
      ]
    },
    {
      "q": "What makes Raymond Briggs’s classic Christmas picture book \"The Snowman\" especially unusual compared to most storybooks?",
      "a": "It tells the entire story in pictures with no words",
      "choices": [
        "It tells the entire story in pictures with no words",
        "Every page is printed on dark blue paper with white ink",
        "It is written backward from Christmas night to morning",
        "Every speech bubble just says \"Tra-la-laa!\" in giant comic letters"
      ]
    },
    {
      "q": "In the picture book \"Olive, the Other Reindeer,\" what kind of animal is Olive?",
      "a": "A small dog",
      "choices": [
        "A small dog",
        "A baby caribou",
        "A snowy owl",
        "Snoopy pretending to be a World War I flying reindeer"
      ]
    },
    {
      "q": "In Matt Haig’s adventure novel \"A Boy Called Christmas,\" what loyal little animal travels north with Nikolas to search for Elfhelm?",
      "a": "A pet mouse named Miika",
      "choices": [
        "A pet mouse named Miika",
        "A snowy fox named Pip",
        "A tiny robin named Tinsel",
        "Heihei the rooster pecking at a snowflake"
      ]
    },
    {
      "q": "In Louisa May Alcott’s \"Little Women,\" what generous thing do the four March sisters do on Christmas morning?",
      "a": "They carry their Christmas breakfast to a poor neighbor family",
      "choices": [
        "They carry their Christmas breakfast to a poor neighbor family",
        "They trade their new winter boots for firewood",
        "They knit scarves for every child at the local schoolhouse",
        "They launch Judy Hopps’s carrot recorder down the chimney"
      ]
    },
    {
      "q": "In \"Harry Potter and the Sorcerer’s Stone,\" what extraordinary magical heirloom does Harry receive anonymously on his first Christmas at Hogwarts?",
      "a": "His father’s Invisibility Cloak",
      "choices": [
        "His father’s Invisibility Cloak",
        "The Marauder’s Map",
        "A Nimbus Two Thousand broomstick",
        "Maui’s giant magical fishhook from Moana"
      ]
    },
    {
      "q": "In the Brothers Grimm fairy tale \"The Elves and the Shoemaker,\" how do the grateful shoemaker and his wife thank the tiny elves who secretly make shoes for them?",
      "a": "They sew tiny new clothes and shoes for the elves",
      "choices": [
        "They sew tiny new clothes and shoes for the elves",
        "They bake a towering spiced plum cake on the workbench",
        "They leave a pouch of shiny gold coins beside the leather",
        "They build a miniature Lego spaceship with a double-decker couch"
      ]
    }
  ],
  "northpole": [
    {
      "q": "If you stood directly at the Geographic North Pole, what would actually be underneath your boots?",
      "a": "Thick shifting sea ice over the Arctic Ocean",
      "choices": [
        "Thick shifting sea ice over the Arctic Ocean",
        "A frozen mountain peak covered in granite",
        "A giant island made of volcanic rock",
        "A giant bouncy Fall Guys slime platform"
      ]
    },
    {
      "q": "How many sunrises and sunsets does the Geographic North Pole experience in an entire year?",
      "a": "One sunrise and one sunset",
      "choices": [
        "One sunrise and one sunset",
        "Twelve sunrises and twelve sunsets",
        "Zero sunrises and zero sunsets",
        "Three hundred sixty-five, because Donald Duck keeps bumping the light switch"
      ]
    },
    {
      "q": "Why would Santa’s polar bear neighbors at the North Pole never meet wild penguins?",
      "a": "Wild penguins live in the Southern Hemisphere, not the Arctic",
      "choices": [
        "Wild penguins live in the Southern Hemisphere, not the Arctic",
        "Penguins hibernate underground every December",
        "Penguins migrate to the equator before winter starts",
        "Penguins are too busy competing in Rocket League tournaments"
      ]
    },
    {
      "q": "What are the shimmering green, pink, and purple ribbons of light often seen dancing across the Arctic winter sky called?",
      "a": "The Aurora Borealis",
      "choices": [
        "The Aurora Borealis",
        "The Winter Solstice Rings",
        "The Polar Mirage",
        "Splatoon’s ultimate sky-inking Turf War"
      ]
    },
    {
      "q": "Which real scientific fact about reindeer suggests that Santa’s antlered sleigh team in December is most likely female?",
      "a": "Female reindeer keep their antlers through winter, while males shed theirs earlier",
      "choices": [
        "Female reindeer keep their antlers through winter, while males shed theirs earlier",
        "Only female reindeer can see in the dark during blizzards",
        "Male reindeer refuse to travel south of the Arctic Circle",
        "Male reindeer are busy training dragons with Hiccup on Berk"
      ]
    },
    {
      "q": "How many sides or points does a classic natural snowflake crystal always have?",
      "a": "Six",
      "choices": [
        "Six",
        "Five",
        "Eight",
        "Forty-two, according to Professor Poopypants’s Snowflake-O-Matic"
      ]
    },
    {
      "q": "In 1900, Austrian inventor Erwin Perzy accidentally created the first snow globe while trying to improve what everyday object?",
      "a": "A brighter surgical lamp",
      "choices": [
        "A brighter surgical lamp",
        "A glass pocket compass",
        "A miniature weather barometer",
        "Wallace’s automated crackers-and-Wensleydale launcher"
      ]
    },
    {
      "q": "When shimmering Christmas tinsel was first invented in Germany around 1610, what precious material was hammered into thin strands to make it?",
      "a": "Real silver",
      "choices": [
        "Real silver",
        "Spun glass",
        "Polished tin",
        "Shiny treasure stolen from Tamatoa’s shell in Moana"
      ]
    },
    {
      "q": "In which country did traditional wooden soldier nutcrackers originate as symbols of good luck and protection?",
      "a": "Germany",
      "choices": [
        "Germany",
        "Norway",
        "Switzerland",
        "Zootopia’s Tundra Town"
      ]
    },
    {
      "q": "On a Hanukkah menorah (hanukkiah), what is the name of the ninth \"helper\" candle used to light the other eight?",
      "a": "The shamash",
      "choices": [
        "The shamash",
        "The dreidel",
        "The latke",
        "The Fire-Breath Torch from Wings of Fire"
      ]
    },
    {
      "q": "During Hanukkah, children play a traditional game with a four-sided spinning top called a dreidel. How many nights does Hanukkah last?",
      "a": "Eight nights",
      "choices": [
        "Eight nights",
        "Seven nights",
        "Twelve nights",
        "Ninety-nine nights if Jerry keeps hiding the spinning top from Tom"
      ]
    },
    {
      "q": "During Kwanzaa, families light seven candles in a wooden candle holder called a kinara. What three colors are the seven candles?",
      "a": "Three red, one black, and three green",
      "choices": [
        "Three red, one black, and three green",
        "Three gold, one white, and three blue",
        "Three red, one yellow, and three white",
        "Neon pink, lime slime, and Lego-brick yellow"
      ]
    },
    {
      "q": "Kwanzaa is celebrated for seven days every year starting right after Christmas. On which dates does it begin and end?",
      "a": "December 26 to January 1",
      "choices": [
        "December 26 to January 1",
        "December 24 to December 30",
        "December 25 to December 31",
        "Whenever Charlie Brown finally kicks Lucy’s football"
      ]
    },
    {
      "q": "If you add up every single gift mentioned across all twelve verses of \"The Twelve Days of Christmas,\" how many gifts do you get in total?",
      "a": "364 gifts",
      "choices": [
        "364 gifts",
        "78 gifts",
        "144 gifts",
        "9,000 fist bumps from Baymax (\"Ba-la-la-la-la\")"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" the \"five golden rings\" are given on Day 5 and repeated every day through Day 12. How many golden rings is that altogether?",
      "a": "40 golden rings",
      "choices": [
        "40 golden rings",
        "25 golden rings",
        "60 golden rings",
        "Zero, because Mr. Snake already swallowed them all"
      ]
    },
    {
      "q": "If Santa’s sleigh cruises at 600 miles per hour without stopping, how many miles does it travel in 45 minutes?",
      "a": "450 miles",
      "choices": [
        "450 miles",
        "300 miles",
        "480 miles",
        "Just far enough for Goofy to yell \"Ya-hoo-hoo-hooey!\""
      ]
    },
    {
      "q": "How did the famous NORAD Tracks Santa tradition accidentally begin in 1955?",
      "a": "A newspaper ad misprinted Santa’s phone number as a military command center",
      "choices": [
        "A newspaper ad misprinted Santa’s phone number as a military command center",
        "An airline pilot spotted reindeer on a radar screen over Alaska",
        "A weather balloon drifted straight into the North Pole workshop",
        "Paddington accidentally dialed a top-secret hotline while looking for marmalade"
      ]
    },
    {
      "q": "What clever official postal code did Canada Post create for letters addressed to Santa Claus at the North Pole?",
      "a": "H0H 0H0",
      "choices": [
        "H0H 0H0",
        "N0P 0L3",
        "S4N 7A0",
        "SNO 0PY"
      ]
    },
    {
      "q": "In the 1800s, gingerbread houses became a huge holiday hit in Germany after the Brothers Grimm published which fairy tale?",
      "a": "Hansel and Gretel",
      "choices": [
        "Hansel and Gretel",
        "Rumpelstiltskin",
        "Snow White",
        "The Bad Guys’ Guide to Baking Without Getting Caught"
      ]
    },
    {
      "q": "In 1882, Edward H. Johnson—a business partner of Thomas Edison—amazed New York City by creating the very first what?",
      "a": "Electrically lit Christmas tree",
      "choices": [
        "Electrically lit Christmas tree",
        "Mechanical skating Santa display",
        "Automated candy cane wrapper",
        "Super Smash Bros tournament on a Victorian telegraph"
      ]
    },
    {
      "q": "The bright red poinsettia plant is native to Mexico and was named after Joel Roberts Poinsett, who introduced it to the United States. What was his job?",
      "a": "The first U.S. Minister (ambassador) to Mexico",
      "choices": [
        "The first U.S. Minister (ambassador) to Mexico",
        "A famous sea captain from Boston",
        "The head gardener at the White House",
        "Isabela Madrigal’s botanical rival from Encanto"
      ]
    },
    {
      "q": "Which day in December is the Winter Solstice, marking the shortest day and longest night of the year in the Northern Hemisphere?",
      "a": "December 21",
      "choices": [
        "December 21",
        "December 1",
        "December 25",
        "The day Mickey Mouse finally remembers where he parked Pluto’s sled"
      ]
    },
    {
      "q": "In the United Kingdom, Canada, and Australia, what is December 26 called, named after the tradition of giving gift boxes to workers and people in need?",
      "a": "Boxing Day",
      "choices": [
        "Boxing Day",
        "Wrapping Day",
        "Second Christmas",
        "Leftover Cookie Guarding Day with Captain Underpants"
      ]
    },
    {
      "q": "Christmas Riddle: What stands in the living room covered in needles all December, yet can never sew a single button?",
      "a": "A Christmas tree",
      "choices": [
        "A Christmas tree",
        "A holiday cactus",
        "A pine wreath",
        "A hedgehog trying to hide in Charlie Brown’s backyard"
      ]
    },
    {
      "q": "Christmas Riddle: What falls softly at the North Pole, never gets a single bruise, and vanishes the moment the sun warms it up?",
      "a": "Snow",
      "choices": [
        "Snow",
        "Icicles",
        "Frost",
        "Toothless’s extra plasma-blast marshmallow"
      ]
    }
  ]
};
