/**
 * 5th Grade Christmas Trivia — 8 Categories & 400 Multiple-Choice Questions (50 per category)
 *
 * Every question includes 4 multiple-choice answers:
 * - 1 correct answer (matches `a`)
 * - 2 plausible holiday distractors
 * - 1 funny, 5th-grade-appropriate pop-culture answer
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
        "It falls through a hole in his robe pocket (but Santa returns it!)",
        "A string of tinsel",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "What is the name of the boy left behind in the movie \"Home Alone\"?",
      "a": "Kevin McCallister",
      "choices": [
        "Kevin McCallister",
        "Uncle Drosselmeyer",
        "Old Man Marley",
        "Minions yelling \"BANANA!\""
      ]
    },
    {
      "q": "In \"The Polar Express,\" what is the first gift of Christmas that the boy receives?",
      "a": "A silver sleigh bell from Santa’s sleigh",
      "choices": [
        "A silver sleigh bell from Santa’s sleigh",
        "It crashes in Chicago",
        "A snow globe",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "What is the name of the Grinch’s loyal dog?",
      "a": "Max",
      "choices": [
        "Max",
        "Old Man Marley",
        "The Wet Bandits",
        "Baby Yoda (Grogu)"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what magical item brings Frosty to life?",
      "a": "An old silk top hat",
      "choices": [
        "An old silk top hat",
        "A red stocking",
        "A pair of mittens",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" what does Hermey the Elf want to be instead of a toymaker?",
      "a": "A dentist",
      "choices": [
        "A dentist",
        "Wooden toys",
        "A red stocking",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Santa Clause,\" what is the name of the head elf at the North Pole?",
      "a": "Bernard",
      "choices": [
        "Bernard",
        "Old Man Marley",
        "The Wet Bandits",
        "Luigi hiding behind the tree"
      ]
    },
    {
      "q": "In \"A Charlie Brown Christmas,\" who explains the true meaning of Christmas?",
      "a": "Linus",
      "choices": [
        "Linus",
        "Yukon Cornelius",
        "\"Singing loud for all to hear!\"",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What town does the Grinch live right above on Mount Crumpit?",
      "a": "Whoville",
      "choices": [
        "Whoville",
        "Paris, France",
        "Iceland",
        "The Nether in Minecraft"
      ]
    },
    {
      "q": "In \"Home Alone,\" where is Kevin’s family traveling for Christmas?",
      "a": "Paris, France",
      "choices": [
        "Paris, France",
        "Iceland",
        "Spain",
        "Bikini Bottom"
      ]
    },
    {
      "q": "In \"Elf,\" what big city does Buddy travel to in order to find his dad?",
      "a": "New York City",
      "choices": [
        "New York City",
        "Germany",
        "Japan",
        "A Roblox Adopt Me server"
      ]
    },
    {
      "q": "In \"Elf,\" what sweet condiment does Buddy pour all over his spaghetti?",
      "a": "Maple syrup",
      "choices": [
        "Maple syrup",
        "Roasted chestnuts",
        "Yule log cake",
        "Ninja Turtles’ anchovy-and-marshmallow pizza"
      ]
    },
    {
      "q": "In \"Home Alone 2,\" what famous city does Kevin accidentally fly to?",
      "a": "New York City",
      "choices": [
        "New York City",
        "Alaska",
        "The Island of Misfit Toys",
        "Green Hill Zone from Sonic"
      ]
    },
    {
      "q": "In \"Home Alone,\" what nickname do the two burglars give themselves?",
      "a": "The Wet Bandits",
      "choices": [
        "The Wet Bandits",
        "Scott Calvin",
        "Jack Frost",
        "Pikachu wearing a Santa hat"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what hot drink do the singing waiters serve on the train?",
      "a": "Hot chocolate!",
      "choices": [
        "Hot chocolate!",
        "Sandy Claws",
        "Using a giant high-tech spaceship (the S-1)",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what word does the Conductor punch into the main boy’s ticket at the end?",
      "a": "BELIEVE",
      "choices": [
        "BELIEVE",
        "Hot chocolate!",
        "Sandy Claws",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" who is the bearded prospector looking for silver and gold?",
      "a": "Yukon Cornelius",
      "choices": [
        "Yukon Cornelius",
        "An old silk top hat",
        "A Red Ryder BB gun",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" what is the name of the scary snow monster?",
      "a": "The Abominable Snowmonster (Bumble)",
      "choices": [
        "The Abominable Snowmonster (Bumble)",
        "Mrs. Claus",
        "Hermey the Elf",
        "A Roblox noob doing an emote"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" what island do unwanted toys live on?",
      "a": "The Island of Misfit Toys",
      "choices": [
        "The Island of Misfit Toys",
        "Finland",
        "The Arctic Circle",
        "Tilted Towers in Fortnite"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" who is the little Who girl who catches the Grinch taking her tree?",
      "a": "Cindy Lou Who",
      "choices": [
        "Cindy Lou Who",
        "Tom Hanks",
        "It falls through a hole in his robe pocket (but Santa returns it!)",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In \"A Christmas Story,\" what gift does Ralphie want more than anything else?",
      "a": "A Red Ryder BB gun",
      "choices": [
        "A Red Ryder BB gun",
        "It crashes in Chicago",
        "A snow globe",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"A Christmas Story,\" what happens to Flick’s tongue on the school playground?",
      "a": "It gets stuck to a frozen flagpole",
      "choices": [
        "It gets stuck to a frozen flagpole",
        "A pink bunny suit",
        "Wooden toys",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"A Christmas Story,\" what pink outfit does Ralphie’s aunt send him for Christmas?",
      "a": "A pink bunny suit",
      "choices": [
        "A pink bunny suit",
        "A silver sleigh bell",
        "A star tree topper",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "In \"The Nightmare Before Christmas,\" what is the name of the Pumpkin King?",
      "a": "Jack Skellington",
      "choices": [
        "Jack Skellington",
        "Frosty the Snowman",
        "Father Christmas",
        "Steve from Minecraft"
      ]
    },
    {
      "q": "In \"The Nightmare Before Christmas,\" what does Jack call Santa Claus?",
      "a": "Sandy Claws",
      "choices": [
        "Sandy Claws",
        "It gets stuck to a frozen flagpole",
        "A postman (mail carrier)",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "In \"The Santa Clause,\" what is the name of the dad who accidentally becomes Santa?",
      "a": "Scott Calvin",
      "choices": [
        "Scott Calvin",
        "Clara Stahlbaum",
        "Bernard",
        "Steve from Minecraft"
      ]
    },
    {
      "q": "In \"The Santa Clause,\" what is Scott Calvin’s son’s name?",
      "a": "Charlie",
      "choices": [
        "Charlie",
        "\"Singing loud for all to hear!\"",
        "It crashes in Chicago",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"A Charlie Brown Christmas,\" what kind of dog decorates his doghouse to win a contest?",
      "a": "Snoopy (a beagle)",
      "choices": [
        "Snoopy (a beagle)",
        "A polar bear",
        "A narwhal",
        "Donkey from Shrek"
      ]
    },
    {
      "q": "In \"A Charlie Brown Christmas,\" what color is the single ornament Charlie Brown puts on his tiny tree?",
      "a": "Red",
      "choices": [
        "Red",
        "Midnight blue",
        "Silver",
        "Minecraft Creeper Green"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what is the name of the magician who wants his hat back?",
      "a": "Professor Hinkle",
      "choices": [
        "Professor Hinkle",
        "Clara Stahlbaum",
        "Scott Calvin",
        "Darth Vader with a candy-cane lightsaber"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what is the first word Frosty says when he comes to life?",
      "a": "\"Happy Birthday!\"",
      "choices": [
        "\"Happy Birthday!\"",
        "\"Fa la la la la!\"",
        "Joyeux Noël!",
        "\"Banana!\" (Minions)"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" where does Karen try to take Frosty so he won’t melt?",
      "a": "The North Pole",
      "choices": [
        "The North Pole",
        "Japan",
        "Alaska",
        "Green Hill Zone from Sonic"
      ]
    },
    {
      "q": "In \"Elf,\" what is the name of the department store where Buddy gets a job?",
      "a": "Gimbels",
      "choices": [
        "Gimbels",
        "Norway",
        "Finland",
        "The Nether in Minecraft"
      ]
    },
    {
      "q": "In \"Elf,\" according to Buddy, what is the best way to spread Christmas cheer?",
      "a": "\"Singing loud for all to hear!\"",
      "choices": [
        "\"Singing loud for all to hear!\"",
        "A silver sleigh bell from Santa’s sleigh",
        "Cindy Lou Who",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"Home Alone,\" what kind of pizza does Kevin order for himself?",
      "a": "A lovely cheese pizza (just for him)",
      "choices": [
        "A lovely cheese pizza (just for him)",
        "A wooden sled",
        "Candy, candy canes, candy corns, and syrup",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"Home Alone,\" what is the name of the old neighbor Kevin is afraid of at first?",
      "a": "Old Man Marley",
      "choices": [
        "Old Man Marley",
        "The Sugar Plum Fairy",
        "Jack Skellington",
        "Pikachu wearing a Santa hat"
      ]
    },
    {
      "q": "In \"The Polar Express,\" who voices the Conductor, the boy, the father, and Santa Claus?",
      "a": "Tom Hanks",
      "choices": [
        "Tom Hanks",
        "An Advent calendar",
        "An old silk top hat",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"Klaus,\" what is the job of the main character Jesper?",
      "a": "A postman (mail carrier)",
      "choices": [
        "A postman (mail carrier)",
        "A pink bunny suit",
        "Wooden toys",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"Klaus,\" what does Klaus make in his cabin in the woods?",
      "a": "Wooden toys",
      "choices": [
        "Wooden toys",
        "A peppermint stick",
        "Hot chocolate!",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"Arthur Christmas,\" how does Arthur’s older brother Steve deliver presents?",
      "a": "Using a giant high-tech spaceship (the S-1)",
      "choices": [
        "Using a giant high-tech spaceship (the S-1)",
        "An evergreen wreath",
        "A wooden sled",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"The Muppet Christmas Carol,\" which Muppet plays Bob Cratchit?",
      "a": "Kermit the Frog",
      "choices": [
        "Kermit the Frog",
        "Fred",
        "Cindy Lou Who",
        "Luigi hiding behind the tree"
      ]
    },
    {
      "q": "In \"The Muppet Christmas Carol,\" which Muppet narrates the story as Charles Dickens?",
      "a": "Gonzo (with Rizzo the Rat)",
      "choices": [
        "Gonzo (with Rizzo the Rat)",
        "Saint Nicholas",
        "The Sugar Plum Fairy",
        "Minions yelling \"BANANA!\""
      ]
    },
    {
      "q": "In \"Mickey’s Christmas Carol,\" which Disney duck plays Ebenezer Scrooge?",
      "a": "Scrooge McDuck",
      "choices": [
        "Scrooge McDuck",
        "Bernard",
        "Kermit the Frog",
        "Shrek in a Christmas sweater"
      ]
    },
    {
      "q": "In \"Rise of the Guardians,\" what does Santa Claus (North) have tattooed on his arms?",
      "a": "\"Naughty\" and \"Nice.\"",
      "choices": [
        "\"Naughty\" and \"Nice.\"",
        "\"Singing loud for all to hear!\"",
        "It crashes in Chicago",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In \"The Christmas Chronicles,\" what happens to Santa’s sleigh after the kids sneak into it?",
      "a": "It crashes in Chicago",
      "choices": [
        "It crashes in Chicago",
        "A red stocking",
        "A pair of mittens",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"The Grinch\" (2018 animated movie), what is the name of the giant reindeer the Grinch tries to use?",
      "a": "Fred",
      "choices": [
        "Fred",
        "Yukon Cornelius",
        "Jacob Marley",
        "Taylor Swift on the Eras Tour"
      ]
    },
    {
      "q": "In \"Elf,\" what animal attacks Buddy in the woods when he tries to hug it?",
      "a": "A raccoon",
      "choices": [
        "A raccoon",
        "A polar bear",
        "A narwhal",
        "Scooby-Doo"
      ]
    },
    {
      "q": "In \"Home Alone 2,\" what bird-loving lady helps Kevin in Central Park?",
      "a": "The Pigeon Lady",
      "choices": [
        "The Pigeon Lady",
        "An Emperor penguin",
        "A harp seal",
        "A Fortnite Llama Piñata"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" who narrates the special as a snowman?",
      "a": "Sam the Snowman",
      "choices": [
        "Sam the Snowman",
        "Tom Hanks",
        "It falls through a hole in his robe pocket (but Santa returns it!)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Polar Express,\" what happens to the boy’s silver sleigh bell when he gets back on the train?",
      "a": "It falls through a hole in his robe pocket (but Santa returns it!)",
      "choices": [
        "It falls through a hole in his robe pocket (but Santa returns it!)",
        "A holly branch",
        "A dentist",
        "A Minion’s pair of goggles"
      ]
    }
  ],
  "songs": [
    {
      "q": "In \"Jingle Bells,\" what kind of sleigh are they riding in?",
      "a": "A one-horse open sleigh",
      "choices": [
        "A one-horse open sleigh",
        "A partridge in a pear tree",
        "Parson Brown",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" what gift is given on the 5th day?",
      "a": "Five golden rings",
      "choices": [
        "Five golden rings",
        "A rock-and-roll electric guitar!",
        "A silver sleigh bell",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "Finish this lyric: \"You better watch out, you better not cry...\"",
      "a": "\"You better not pout, I’m telling you why — Santa Claus is coming to town!\"",
      "choices": [
        "\"You better not pout, I’m telling you why — Santa Claus is coming to town!\"",
        "\"The Lord is come.\"",
        "\"Happy Holidays!\"",
        "\"It’s-a me, Santa!\" (Mario)"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what were Frosty’s eyes made out of?",
      "a": "Two eyes made out of coal",
      "choices": [
        "Two eyes made out of coal",
        "Parson Brown",
        "Their two front teeth",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "What famous song begins with the words \"Chestnuts roasting on an open fire\"?",
      "a": "\"The Christmas Song.\"",
      "choices": [
        "\"The Christmas Song.\"",
        "\"White Christmas\"",
        "\"Deck the Halls\"",
        "\"Baby Shark\" (North Pole Remix)"
      ]
    },
    {
      "q": "In \"We Wish You a Merry Christmas,\" what kind of pudding do the singers ask for?",
      "a": "Figgy pudding",
      "choices": [
        "Figgy pudding",
        "Hot chocolate",
        "Pumpkin pie",
        "Ninja Turtles’ anchovy-and-marshmallow pizza"
      ]
    },
    {
      "q": "Which song tells the story of a boy who plays a musical instrument for baby Jesus?",
      "a": "\"The Little Drummer Boy.\"",
      "choices": [
        "\"The Little Drummer Boy.\"",
        "\"Joy to the World\"",
        "\"Silent Night\"",
        "\"Baby Shark\" (North Pole Remix)"
      ]
    },
    {
      "q": "In \"Deck the Halls,\" what are we supposed to deck the halls with?",
      "a": "Boughs of holly",
      "choices": [
        "Boughs of holly",
        "Bells",
        "A string of tinsel",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"Silent Night,\" what are the next two words after \"Silent night\"?",
      "a": "\"Holy night.\"",
      "choices": [
        "\"Holy night.\"",
        "\"Jingle all the way!\"",
        "\"The Lord is come.\"",
        "\"I choose you, Rudolph!\" (Pokémon)"
      ]
    },
    {
      "q": "In \"Up on the Housetop,\" whose feet go \"click, click, click\"?",
      "a": "The reindeer paws",
      "choices": [
        "The reindeer paws",
        "A red stocking",
        "A pair of mittens",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" what gift is given on the very first day?",
      "a": "A partridge in a pear tree",
      "choices": [
        "A partridge in a pear tree",
        "An evergreen wreath",
        "A wooden sled",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" what are the 8 maids doing?",
      "a": "Eight maids a-milking",
      "choices": [
        "Eight maids a-milking",
        "Little Will",
        "A manger (no crib for a bed)",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" how many French hens are given?",
      "a": "Three French hens",
      "choices": [
        "Three French hens",
        "12",
        "Twelve drummers drumming",
        "1,000,000 (if MrBeast is counting)"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" what kind of birds are given on the 2nd day?",
      "a": "Two turtle doves",
      "choices": [
        "Two turtle doves",
        "A one-horse open sleigh",
        "Santa Claus Lane",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" how many drummers are drumming?",
      "a": "Twelve drummers drumming",
      "choices": [
        "Twelve drummers drumming",
        "25",
        "3",
        "Zero — the Grinch ate the numbers"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" what would the other reindeer never let Rudolph join in?",
      "a": "Any reindeer games",
      "choices": [
        "Any reindeer games",
        "Boughs of holly",
        "A button nose",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"Rudolph the Red-Nosed Reindeer,\" what kind of Christmas Eve was it when Santa asked Rudolph for help?",
      "a": "A foggy Christmas Eve",
      "choices": [
        "A foggy Christmas Eve",
        "The holly that will be on your own front door",
        "A nutcracker soldier",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what was Frosty’s nose made of?",
      "a": "A button nose",
      "choices": [
        "A button nose",
        "A poinsettia",
        "The reindeer paws",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"Frosty the Snowman,\" what did the traffic cop yell at Frosty?",
      "a": "\"Stop!\"",
      "choices": [
        "\"Stop!\"",
        "O Tannenbaum",
        "A white Christmas",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "In \"Winter Wonderland,\" who do we pretend the snowman is?",
      "a": "Parson Brown",
      "choices": [
        "Parson Brown",
        "A golden ornament",
        "Five golden rings",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"Winter Wonderland,\" what are the birds doing in the song? \"Gone away is the bluebird, here to stay is a...\"",
      "a": "New bird!",
      "choices": [
        "New bird!",
        "A star tree topper",
        "A peppermint stick",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"Jingle Bell Rock,\" where are people dancing and prancing?",
      "a": "In Jingle Bell Square",
      "choices": [
        "In Jingle Bell Square",
        "Italy",
        "The Netherlands",
        "Hogwarts School of Witchcraft"
      ]
    },
    {
      "q": "In \"Rockin’ Around the Christmas Tree,\" what kind of pie will they have later?",
      "a": "Pumpkin pie",
      "choices": [
        "Pumpkin pie",
        "Sugar cookies",
        "Peppermint bark",
        "Scooby Snacks and pizza"
      ]
    },
    {
      "q": "In \"Let It Snow! Let It Snow! Let It Snow!,\" what snack did the singer bring for popping?",
      "a": "Corn (popcorn)",
      "choices": [
        "Corn (popcorn)",
        "Figgy pudding",
        "Chocolate fudge",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "In \"Silver Bells,\" where is it Christmas time?",
      "a": "In the city",
      "choices": [
        "In the city",
        "Chicago, Illinois",
        "Italy",
        "A Minecraft Woodland Mansion"
      ]
    },
    {
      "q": "In \"Here Comes Santa Claus,\" what lane is Santa coming right down?",
      "a": "Santa Claus Lane",
      "choices": [
        "Santa Claus Lane",
        "A hula hoop",
        "He sees you when you’re sleeping and knows when you’re awake!",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "In \"Sleigh Ride,\" what sound does the horse make at the end of the song?",
      "a": "A whinny (neigh)!",
      "choices": [
        "A whinny (neigh)!",
        "A pair of ice skates",
        "Eight maids a-milking",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"Up on the Housetop,\" who gets a hammer and lots of tacks?",
      "a": "Little Will",
      "choices": [
        "Little Will",
        "A poinsettia",
        "The reindeer paws",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"Up on the Housetop,\" what does little Nell ask Santa for?",
      "a": "A dolly that laughs and cries",
      "choices": [
        "A dolly that laughs and cries",
        "A peppermint stick",
        "A partridge in a pear tree",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"Feliz Navidad,\" what two languages are sung in the song?",
      "a": "Spanish and English",
      "choices": [
        "Spanish and English",
        "A partridge in a pear tree",
        "Parson Brown",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"All I Want for Christmas Is My Two Front Teeth,\" what is the singer missing?",
      "a": "Their two front teeth",
      "choices": [
        "Their two front teeth",
        "The reindeer paws",
        "\"Stop!\"",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"I Want a Hippopotamus for Christmas,\" what animal does the singer say is the only thing that will do?",
      "a": "A hippopotamus",
      "choices": [
        "A hippopotamus",
        "A snowshoe hare",
        "A caribou",
        "Snorlax blocking the chimney"
      ]
    },
    {
      "q": "In \"The Chipmunk Song,\" what does Alvin want for Christmas?",
      "a": "A hula hoop",
      "choices": [
        "A hula hoop",
        "A pair of mittens",
        "A pair of ice skates",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"O Christmas Tree,\" what German words are the original title of the song?",
      "a": "O Tannenbaum",
      "choices": [
        "O Tannenbaum",
        "A string of tinsel",
        "A poinsettia",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"Deck the Halls,\" what cheerful syllable is repeated over and over?",
      "a": "\"Fa la la la la, la la la la!\"",
      "choices": [
        "\"Fa la la la la, la la la la!\"",
        "\"Merry Christmas to all!\"",
        "\"You better not pout, I’m telling you why — Santa Claus is coming to town!\"",
        "\"Bazinga!\""
      ]
    },
    {
      "q": "In \"Jingle Bells,\" what do the bells on bobtail make bright?",
      "a": "Spirits (\"making spirits bright\")!",
      "choices": [
        "Spirits (\"making spirits bright\")!",
        "A manger (no crib for a bed)",
        "Spiders!",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In \"Joy to the World,\" what is the very next line after \"Joy to the world\"?",
      "a": "\"The Lord is come.\"",
      "choices": [
        "\"The Lord is come.\"",
        "Frohe Weihnachten!",
        "\"Ho, ho, ho!\"",
        "\"I’m ready! I’m ready!\" (SpongeBob)"
      ]
    },
    {
      "q": "In \"Away in a Manger,\" what did baby Jesus lay down his sweet head on?",
      "a": "A manger (no crib for a bed)",
      "choices": [
        "A manger (no crib for a bed)",
        "\"Stop!\"",
        "Spanish and English",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"We Three Kings,\" what direction is the star leading the kings?",
      "a": "Westward (\"Westward leading, still proceeding\")",
      "choices": [
        "Westward (\"Westward leading, still proceeding\")",
        "A nutcracker soldier",
        "A golden ornament",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"Hark! The Herald Angels Sing,\" who are the angels singing glory to?",
      "a": "The newborn King",
      "choices": [
        "The newborn King",
        "A hula hoop",
        "He sees you when you’re sleeping and knows when you’re awake!",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "In \"Run Rudolph Run,\" what musical instrument does the little boy ask Santa for?",
      "a": "A rock-and-roll electric guitar!",
      "choices": [
        "A rock-and-roll electric guitar!",
        "A nutcracker soldier",
        "A golden ornament",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"Santa Claus Is Coming to Town,\" what does Santa know about you right now?",
      "a": "He sees you when you’re sleeping and knows when you’re awake!",
      "choices": [
        "He sees you when you’re sleeping and knows when you’re awake!",
        "A poinsettia",
        "The reindeer paws",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"White Christmas,\" what is the singer dreaming of?",
      "a": "A white Christmas",
      "choices": [
        "A white Christmas",
        "A dolly that laughs and cries",
        "Westward (\"Westward leading, still proceeding\")",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"It’s Beginning to Look a Lot Like Christmas,\" what is the prettiest sight to see?",
      "a": "The holly that will be on your own front door",
      "choices": [
        "The holly that will be on your own front door",
        "A manger (no crib for a bed)",
        "Spiders!",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"You’re a Mean One, Mr. Grinch,\" what is his brain full of?",
      "a": "Spiders!",
      "choices": [
        "Spiders!",
        "Two turtle doves",
        "Santa Claus Lane",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "In \"You’re a Mean One, Mr. Grinch,\" what wouldn’t the singer touch him with?",
      "a": "A thirty-nine-and-a-half foot pole",
      "choices": [
        "A thirty-nine-and-a-half foot pole",
        "A dolly that laughs and cries",
        "Westward (\"Westward leading, still proceeding\")",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"Must Be Santa,\" what color is Santa’s beard in the song?",
      "a": "White",
      "choices": [
        "White",
        "Black",
        "Gold",
        "Pikachu Electric Yellow"
      ]
    },
    {
      "q": "In \"Carol of the Bells,\" what musical instruments are the song named after?",
      "a": "Bells",
      "choices": [
        "Bells",
        "A partridge in a pear tree",
        "Parson Brown",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" how many swans are a-swimming?",
      "a": "Seven swans a-swimming",
      "choices": [
        "Seven swans a-swimming",
        "Ten lords a-leaping",
        "9",
        "Over 9,000!"
      ]
    },
    {
      "q": "In \"The Twelve Days of Christmas,\" how many lords are a-leaping?",
      "a": "Ten lords a-leaping",
      "choices": [
        "Ten lords a-leaping",
        "Twelve drummers drumming",
        "7",
        "151 (the original Pokémon count)"
      ]
    }
  ],
  "santa": [
    {
      "q": "How many reindeer pull Santa’s sleigh when Rudolph leads the way?",
      "a": "9 reindeer",
      "choices": [
        "9 reindeer",
        "25",
        "4",
        "151 (the original Pokémon count)"
      ]
    },
    {
      "q": "Name two of Santa’s reindeer whose names start with the letter \"D\".",
      "a": "Dasher, Dancer, or Donner",
      "choices": [
        "Dasher, Dancer, or Donner",
        "Laying a finger aside of his nose and giving a nod!",
        "H0H 0H0 (\"Ho Ho Ho!\")",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "Which reindeer shares a name with the Roman god of love?",
      "a": "Cupid",
      "choices": [
        "Cupid",
        "Ralphie Parker",
        "Comet",
        "Garfield complaining about Mondays"
      ]
    },
    {
      "q": "What is Santa’s famous three-word laugh?",
      "a": "\"Ho, ho, ho!\"",
      "choices": [
        "\"Ho, ho, ho!\"",
        "\"Merry Christmas to all!\"",
        "\"Happy Holidays!\"",
        "\"Gotta go fast!\" (Sonic)"
      ]
    },
    {
      "q": "What does Santa check twice before Christmas Eve?",
      "a": "His Naughty and Nice list",
      "choices": [
        "His Naughty and Nice list",
        "A golden ornament",
        "Kris Kringle",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "Which reindeer’s name means \"lightning\" in German?",
      "a": "Blitzen",
      "choices": [
        "Blitzen",
        "Bob Cratchit",
        "Bernard the Elf",
        "MrBeast giving away 10,000 sleds"
      ]
    },
    {
      "q": "What is the name of Santa’s wife?",
      "a": "Mrs. Claus",
      "choices": [
        "Mrs. Claus",
        "Old Man Marley",
        "Vixen",
        "SpongeBob SquarePants"
      ]
    },
    {
      "q": "How does Santa usually enter a house on Christmas Eve?",
      "a": "Down the chimney",
      "choices": [
        "Down the chimney",
        "A poinsettia",
        "A lump of coal",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "What color is Santa’s belt?",
      "a": "Black (with a gold buckle)",
      "choices": [
        "Black (with a gold buckle)",
        "Red with white fur trim and a white pom-pom",
        "Midnight blue",
        "Fortnite Storm Purple"
      ]
    },
    {
      "q": "Which reindeer’s name starts with the letter \"V\"?",
      "a": "Vixen",
      "choices": [
        "Vixen",
        "Jack Frost",
        "Yukon Cornelius",
        "Spider-Man swinging down the chimney"
      ]
    },
    {
      "q": "Which reindeer’s name means \"thunder\" in German?",
      "a": "Donner",
      "choices": [
        "Donner",
        "Blitzen",
        "Father Christmas",
        "Sonic the Hedgehog"
      ]
    },
    {
      "q": "Which reindeer is named after a streak of light in outer space?",
      "a": "Comet",
      "choices": [
        "Comet",
        "Sinterklaas",
        "Kevin McCallister",
        "A Minecraft Villager saying \"Hrmmm\""
      ]
    },
    {
      "q": "Which reindeer’s name starts with the letter \"P\"?",
      "a": "Prancer",
      "choices": [
        "Prancer",
        "Bernard the Elf",
        "Blitzen",
        "Darth Vader with a candy-cane lightsaber"
      ]
    },
    {
      "q": "Which reindeer’s name starts with the letter \"C\" besides Cupid?",
      "a": "Comet",
      "choices": [
        "Comet",
        "Mrs. Claus",
        "Both males and females",
        "Taylor Swift on the Eras Tour"
      ]
    },
    {
      "q": "How many original reindeer did Santa have before Rudolph was added?",
      "a": "8 reindeer",
      "choices": [
        "8 reindeer",
        "32",
        "5",
        "64 (one full Minecraft stack)"
      ]
    },
    {
      "q": "Where are Santa’s home and toy workshop located?",
      "a": "The North Pole",
      "choices": [
        "The North Pole",
        "Australia",
        "Antarctica",
        "Shrek’s swamp"
      ]
    },
    {
      "q": "What does Santa carry all the children’s presents in?",
      "a": "A big sack (or magic toy bag)",
      "choices": [
        "A big sack (or magic toy bag)",
        "North",
        "A snow globe",
        "A Poké Ball"
      ]
    },
    {
      "q": "What color is the fluffy trim on Santa’s red suit and hat?",
      "a": "White",
      "choices": [
        "White",
        "Emerald green",
        "Gold",
        "Mario Mushroom Red-and-Polka-Dot"
      ]
    },
    {
      "q": "What do naughty kids supposedly get in their stockings instead of toys?",
      "a": "A lump of coal",
      "choices": [
        "A lump of coal",
        "Down the chimney",
        "His bright red nose",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What historic figure is Santa Claus partly inspired by?",
      "a": "Saint Nicholas",
      "choices": [
        "Saint Nicholas",
        "An evergreen wreath",
        "A wooden sled",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "In the United Kingdom, what name do many children call Santa Claus?",
      "a": "Father Christmas",
      "choices": [
        "Father Christmas",
        "Mrs. Claus",
        "Hermey the Elf",
        "Shrek in a Christmas sweater"
      ]
    },
    {
      "q": "In France, what is Santa Claus called?",
      "a": "Père Noël",
      "choices": [
        "Père Noël",
        "Dasher, Dancer, or Donner",
        "St. Nick (Saint Nicholas)",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "What is Santa’s famous nickname that starts with \"St.\"?",
      "a": "St. Nick (Saint Nicholas)",
      "choices": [
        "St. Nick (Saint Nicholas)",
        "Jingle!",
        "Christmas magic (or magic reindeer dust/food)",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "What other famous nickname for Santa sounds like a crispy snack? (Hint: Kris ___)",
      "a": "Kris Kringle",
      "choices": [
        "Kris Kringle",
        "His bright red nose",
        "A flying sleigh",
        "A Poké Ball"
      ]
    },
    {
      "q": "What special glowing feature helps Rudolph guide Santa’s sleigh in fog?",
      "a": "His bright red nose",
      "choices": [
        "His bright red nose",
        "Letters to Santa (wish lists)",
        "Curled toes (often with little bells!)",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What sound do the bells on Santa’s sleigh make?",
      "a": "Jingle!",
      "choices": [
        "Jingle!",
        "His bright red nose",
        "A flying sleigh",
        "A Poké Ball"
      ]
    },
    {
      "q": "What do children mail to the North Pole in December to tell Santa what they want?",
      "a": "Letters to Santa (wish lists)",
      "choices": [
        "Letters to Santa (wish lists)",
        "A string of tinsel",
        "A poinsettia",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What type of boots does Santa wear?",
      "a": "Black boots",
      "choices": [
        "Black boots",
        "A poinsettia",
        "A lump of coal",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what does Santa’s belly shake like when he laughs?",
      "a": "A bowl full of jelly",
      "choices": [
        "A bowl full of jelly",
        "\"Bah! Humbug!\"",
        "Buon Natale!",
        "\"I’m ready! I’m ready!\" (SpongeBob)"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" how does Santa go back up the chimney?",
      "a": "Laying a finger aside of his nose and giving a nod!",
      "choices": [
        "Laying a finger aside of his nose and giving a nod!",
        "Christmas magic (or magic reindeer dust/food)",
        "A silver sleigh bell",
        "A Poké Ball"
      ]
    },
    {
      "q": "What real-life animal is another name for a reindeer in North America?",
      "a": "Caribou",
      "choices": [
        "Caribou",
        "A walrus",
        "A snowshoe hare",
        "Pikachu"
      ]
    },
    {
      "q": "In real life, which reindeer grow antlers?",
      "a": "Both males and females",
      "choices": [
        "Both males and females",
        "Frosty the Snowman",
        "Father Christmas",
        "MrBeast giving away 10,000 sleds"
      ]
    },
    {
      "q": "What do real reindeer love to eat in the snowy tundra?",
      "a": "Lichen (reindeer moss) and plants",
      "choices": [
        "Lichen (reindeer moss) and plants",
        "A flying sleigh",
        "Santa’s Magic Key",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What organization famously tracks Santa’s sleigh on radar every Christmas Eve?",
      "a": "NORAD (NORAD Tracks Santa)",
      "choices": [
        "NORAD (NORAD Tracks Santa)",
        "A red stocking",
        "A pair of mittens",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What color is Santa’s hat?",
      "a": "Red with white fur trim and a white pom-pom",
      "choices": [
        "Red with white fur trim and a white pom-pom",
        "Roses (and his nose like a cherry!)",
        "Black",
        "SpongeBob SquarePants Yellow"
      ]
    },
    {
      "q": "What does Santa ride in to travel around the world?",
      "a": "A flying sleigh",
      "choices": [
        "A flying sleigh",
        "Saint Nicholas",
        "Black boots",
        "A Poké Ball"
      ]
    },
    {
      "q": "Which reindeer’s name sounds like someone who loves to dance?",
      "a": "Dancer",
      "choices": [
        "Dancer",
        "Jacob Marley",
        "Jack Skellington",
        "Patrick Star"
      ]
    },
    {
      "q": "Which reindeer’s name means to run very fast?",
      "a": "Dasher",
      "choices": [
        "Dasher",
        "Comet",
        "Jack Frost",
        "Kirby inhaling all the presents"
      ]
    },
    {
      "q": "What night of the year does Santa deliver presents?",
      "a": "Christmas Eve (December 24th)",
      "choices": [
        "Christmas Eve (December 24th)",
        "November",
        "February",
        "Whenever Taylor Swift drops a surprise album"
      ]
    },
    {
      "q": "What kind of magic helps Santa’s reindeer fly?",
      "a": "Christmas magic (or magic reindeer dust/food)",
      "choices": [
        "Christmas magic (or magic reindeer dust/food)",
        "A nutcracker soldier",
        "A golden ornament",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In the Netherlands, what is the name of the traditional gift-bringer who inspired Santa Claus?",
      "a": "Sinterklaas",
      "choices": [
        "Sinterklaas",
        "La Befana",
        "Prancer",
        "Squidward Tentacles"
      ]
    },
    {
      "q": "What color are Santa’s rosy cheeks often compared to in poems?",
      "a": "Roses (and his nose like a cherry!)",
      "choices": [
        "Roses (and his nose like a cherry!)",
        "Midnight blue",
        "Crimson red",
        "SpongeBob SquarePants Yellow"
      ]
    },
    {
      "q": "What do Santa’s elves wear on the tips of their shoes in classic cartoons?",
      "a": "Curled toes (often with little bells!)",
      "choices": [
        "Curled toes (often with little bells!)",
        "Montgomery Ward",
        "A candy cane",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "Who usually bakes cookies and helps keep the North Pole running smoothly alongside Santa?",
      "a": "Mrs. Claus",
      "choices": [
        "Mrs. Claus",
        "Tiny Tim",
        "Linus Van Pelt",
        "MrBeast giving away 10,000 sleds"
      ]
    },
    {
      "q": "What company’s 1930s advertisements helped make Santa’s red-and-white look super famous?",
      "a": "Coca-Cola",
      "choices": [
        "Coca-Cola",
        "Santa’s Magic Key",
        "A string of tinsel",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In Canada, what special postal code can kids use to send mail to Santa?",
      "a": "H0H 0H0 (\"Ho Ho Ho!\")",
      "choices": [
        "H0H 0H0 (\"Ho Ho Ho!\")",
        "Lichen (reindeer moss) and plants",
        "North",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What direction would you travel from the United States to reach the North Pole?",
      "a": "North",
      "choices": [
        "North",
        "Père Noël",
        "Laying a finger aside of his nose and giving a nod!",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What department store created the story of Rudolph the Red-Nosed Reindeer in 1939?",
      "a": "Montgomery Ward",
      "choices": [
        "Montgomery Ward",
        "North",
        "A snow globe",
        "A Poké Ball"
      ]
    },
    {
      "q": "How many total legs do Santa’s 9 reindeer have combined?",
      "a": "36 legs (9 × 4 = 36)",
      "choices": [
        "36 legs (9 × 4 = 36)",
        "24",
        "3",
        "Zero — the Grinch ate the numbers"
      ]
    },
    {
      "q": "If Santa visits a house with no chimney, what magical item do some families hang on the doorknob for him?",
      "a": "Santa’s Magic Key",
      "choices": [
        "Santa’s Magic Key",
        "A snow globe",
        "An Advent calendar",
        "A glowing LEGO brick you accidentally step on"
      ]
    }
  ],
  "traditions": [
    {
      "q": "Which country started the tradition of putting up and decorating a Christmas tree?",
      "a": "Germany",
      "choices": [
        "Germany",
        "Mexico",
        "Greece",
        "The Nether in Minecraft"
      ]
    },
    {
      "q": "What plant do people traditionally hang in doorways during Christmas?",
      "a": "Mistletoe",
      "choices": [
        "Mistletoe",
        "Christmas markets (Christkindlmarkt)",
        "The King (or Queen) of the United Kingdom",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In Mexico, what is the popular star-shaped party object filled with candy at Christmas?",
      "a": "A piñata",
      "choices": [
        "A piñata",
        "The King (or Queen) of the United Kingdom",
        "On roller skates!",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What is the day after Christmas (December 26) called in the UK and Canada?",
      "a": "Boxing Day",
      "choices": [
        "Boxing Day",
        "December 26th",
        "March",
        "The 32nd of Nevuary"
      ]
    },
    {
      "q": "In Spain and Latin America, how do you say \"Merry Christmas\"?",
      "a": "¡Feliz Navidad!",
      "choices": [
        "¡Feliz Navidad!",
        "Frohe Weihnachten!",
        "\"Ho, ho, ho!\"",
        "\"I’m ready! I’m ready!\" (SpongeBob)"
      ]
    },
    {
      "q": "What do children in the Netherlands leave by the fireplace instead of stockings?",
      "a": "Their shoes (or wooden clogs)",
      "choices": [
        "Their shoes (or wooden clogs)",
        "A string of tinsel",
        "A poinsettia",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What season is it during Christmas in Australia?",
      "a": "Summer!",
      "choices": [
        "Summer!",
        "On roller skates!",
        "A string of tinsel",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What calendar has 24 little doors to count down the days to Christmas?",
      "a": "An Advent calendar",
      "choices": [
        "An Advent calendar",
        "A Nutcracker",
        "A golden ornament",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "What red-and-green flower is most closely associated with Christmas?",
      "a": "The poinsettia",
      "choices": [
        "The poinsettia",
        "A star tree topper",
        "A peppermint stick",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "Where do people traditionally hang stockings on Christmas Eve?",
      "a": "By the fireplace (or chimney)",
      "choices": [
        "By the fireplace (or chimney)",
        "Paris, France",
        "Iceland",
        "Tilted Towers in Fortnite"
      ]
    },
    {
      "q": "In Japan, what surprising fast-food restaurant is a super popular Christmas dinner tradition?",
      "a": "KFC (Kentucky Fried Chicken)!",
      "choices": [
        "KFC (Kentucky Fried Chicken)!",
        "The National Christmas Tree (at the White House)",
        "An extra empty seat (place setting) at the dinner table",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In the United Kingdom, what colorful paper tubes do people pull open at Christmas dinner for a pop, paper crown, and joke?",
      "a": "Christmas crackers",
      "choices": [
        "Christmas crackers",
        "Snow white",
        "Parols",
        "Minecraft Creeper Green"
      ]
    },
    {
      "q": "In Italy, who is the friendly old woman who delivers candy and gifts to children on January 5th?",
      "a": "La Befana",
      "choices": [
        "La Befana",
        "KFC (Kentucky Fried Chicken)!",
        "Christmas markets (Christkindlmarkt)",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In France, how do you say \"Merry Christmas\"?",
      "a": "Joyeux Noël!",
      "choices": [
        "Joyeux Noël!",
        "\"God bless us, every one!\"",
        "\"Jingle all the way!\"",
        "\"Bazinga!\""
      ]
    },
    {
      "q": "In Germany, what fun ornament is sometimes hidden on the Christmas tree for the first kid who spots it to win a prize?",
      "a": "A Christmas pickle ornament!",
      "choices": [
        "A Christmas pickle ornament!",
        "An extra empty seat (place setting) at the dinner table",
        "A silver sleigh bell",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In Hawaii, how do you say \"Merry Christmas\"?",
      "a": "Mele Kalikimaka!",
      "choices": [
        "Mele Kalikimaka!",
        "\"Merry Christmas to all!\"",
        "¡Feliz Navidad!",
        "\"Let’s-a go!\" (Super Mario)"
      ]
    },
    {
      "q": "In Mexico, what nine-night celebration with processions and songs leads up to Christmas Eve?",
      "a": "Las Posadas",
      "choices": [
        "Las Posadas",
        "An extra empty seat (place setting) at the dinner table",
        "A silver sleigh bell",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In Sweden, what day on December 13th honors a saint with girls wearing glowing candle crowns?",
      "a": "Saint Lucia Day",
      "choices": [
        "Saint Lucia Day",
        "Las Posadas",
        "The Yule Log",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In Iceland, how many mischievous \"Yule Lads\" visit children in the 13 days before Christmas?",
      "a": "13 Yule Lads",
      "choices": [
        "13 Yule Lads",
        "24",
        "4",
        "1,000,000 (if MrBeast is counting)"
      ]
    },
    {
      "q": "In Australia, where do many families go to celebrate Christmas Day because it’s warm?",
      "a": "The beach (for a Christmas barbecue!)",
      "choices": [
        "The beach (for a Christmas barbecue!)",
        "Secret Santa",
        "New York City",
        "Pallet Town from Pokémon"
      ]
    },
    {
      "q": "In Norway, what household cleaning tool do some people playfully hide on Christmas Eve based on old folklore?",
      "a": "Brooms!",
      "choices": [
        "Brooms!",
        "The Pōhutukawa tree",
        "A red stocking",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In Spain, what lucky fruit do people eat 12 of at midnight on New Year’s Eve?",
      "a": "12 grapes",
      "choices": [
        "12 grapes",
        "9",
        "36",
        "Over 9,000!"
      ]
    },
    {
      "q": "In Ukraine, what sparkling, unexpected decoration is sometimes placed on Christmas trees for good luck?",
      "a": "A spider web ornament",
      "choices": [
        "A spider web ornament",
        "A piñata",
        "A Christmas pickle ornament!",
        "A Poké Ball"
      ]
    },
    {
      "q": "In the Philippines, what colorful star-shaped lanterns are hung in windows at Christmas?",
      "a": "Parols",
      "choices": [
        "Parols",
        "Midnight blue",
        "Snow white",
        "SpongeBob SquarePants Yellow"
      ]
    },
    {
      "q": "In Germany, what outdoor holiday street markets sell ornaments, crafts, and warm treats?",
      "a": "Christmas markets (Christkindlmarkt)",
      "choices": [
        "Christmas markets (Christkindlmarkt)",
        "A golden ornament",
        "A piñata",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "Which country sends a giant Christmas tree to London’s Trafalgar Square every year as a thank-you gift?",
      "a": "Norway",
      "choices": [
        "Norway",
        "Alaska",
        "Rockefeller Center",
        "Bowser’s Castle"
      ]
    },
    {
      "q": "In the United States, what famous plaza in New York City hosts a gigantic Christmas tree lighting every year?",
      "a": "Rockefeller Center",
      "choices": [
        "Rockefeller Center",
        "White Elephant (or Yankee Swap)",
        "Chicago, Illinois",
        "Tatooine in Star Wars"
      ]
    },
    {
      "q": "What famous U.S. Christmas tree stands outside the President’s home in Washington, D.C.?",
      "a": "The National Christmas Tree (at the White House)",
      "choices": [
        "The National Christmas Tree (at the White House)",
        "Papai Noel",
        "Hogmanay",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "What is the traditional gift-exchange game where everyone draws a name and keeps it a secret?",
      "a": "Secret Santa",
      "choices": [
        "Secret Santa",
        "Paris, France",
        "Iceland",
        "Bowser’s Castle"
      ]
    },
    {
      "q": "What is the silly gift-exchange game where players can steal unwrapped presents from each other?",
      "a": "White Elephant (or Yankee Swap)",
      "choices": [
        "White Elephant (or Yankee Swap)",
        "Finland",
        "The Arctic Circle",
        "A Roblox Adopt Me server"
      ]
    },
    {
      "q": "In Germany, how do you say \"Merry Christmas\"?",
      "a": "Frohe Weihnachten!",
      "choices": [
        "Frohe Weihnachten!",
        "Joyeux Noël!",
        "Buon Natale!",
        "\"Hrmmm!\" (Minecraft Villager)"
      ]
    },
    {
      "q": "In Italy, how do you say \"Merry Christmas\"?",
      "a": "Buon Natale!",
      "choices": [
        "Buon Natale!",
        "\"Ho, ho, ho!\"",
        "\"Happy Holidays!\"",
        "\"It’s-a me, Santa!\" (Mario)"
      ]
    },
    {
      "q": "Which country did the poinsettia plant originally come from?",
      "a": "Mexico",
      "choices": [
        "Mexico",
        "Rockefeller Center",
        "Paris, France",
        "The Krusty Krab"
      ]
    },
    {
      "q": "What holiday tradition involves driving around neighborhoods at night to look at decorated houses?",
      "a": "Looking at Christmas lights!",
      "choices": [
        "Looking at Christmas lights!",
        "A Christmas pickle ornament!",
        "The Pōhutukawa tree",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What is the tradition of burning a special decorated log in the fireplace at Christmas called?",
      "a": "The Yule Log",
      "choices": [
        "The Yule Log",
        "The poinsettia",
        "A spider web ornament",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In Finland, what snowy northern region is famous for being \"Santa Claus Village\"?",
      "a": "Lapland (Rovaniemi)",
      "choices": [
        "Lapland (Rovaniemi)",
        "Iceland",
        "Spain",
        "Shrek’s swamp"
      ]
    },
    {
      "q": "In Canada and the U.S., what tiny toy scout sits on shelves in December to \"report\" back to Santa?",
      "a": "Elf on the Shelf",
      "choices": [
        "Elf on the Shelf",
        "Christmas markets (Christkindlmarkt)",
        "The King (or Queen) of the United Kingdom",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In Greece, what decorated object was traditionally lit up at Christmas before Christmas trees became popular?",
      "a": "Wooden boats (karavaki)",
      "choices": [
        "Wooden boats (karavaki)",
        "A star tree topper",
        "A peppermint stick",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "In Brazil, what is Santa Claus called? (Hint: Father Christmas in Portuguese)",
      "a": "Papai Noel",
      "choices": [
        "Papai Noel",
        "Summer!",
        "Saint Lucia Day",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In England, who gives a traditional Christmas Day speech on TV every year?",
      "a": "The King (or Queen) of the United Kingdom",
      "choices": [
        "The King (or Queen) of the United Kingdom",
        "A peppermint stick",
        "The poinsettia",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What day of the year is known as \"Three Kings’ Day\" (Epiphany) in many countries?",
      "a": "January 6th",
      "choices": [
        "January 6th",
        "March",
        "December 25th",
        "The 32nd of Nevuary"
      ]
    },
    {
      "q": "In Poland, what is traditionally left empty at the Christmas Eve dinner table for an unexpected guest?",
      "a": "An extra empty seat (place setting) at the dinner table",
      "choices": [
        "An extra empty seat (place setting) at the dinner table",
        "A holly branch",
        "Summer!",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In New Zealand, what bright red-blooming coastal tree is known as the \"New Zealand Christmas Tree\"?",
      "a": "The Pōhutukawa tree",
      "choices": [
        "The Pōhutukawa tree",
        "A red stocking",
        "A pair of mittens",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "What green plant with spiky leaves and bright red berries is used to decorate halls at Christmas?",
      "a": "Holly",
      "choices": [
        "Holly",
        "A snow globe",
        "An Advent calendar",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What traditional wooden German soldier figurine is displayed at Christmas?",
      "a": "A Nutcracker",
      "choices": [
        "A Nutcracker",
        "A piñata",
        "A Christmas pickle ornament!",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What is a small scene showing baby Jesus in a stable with Mary, Joseph, and animals called?",
      "a": "A Nativity scene (or crèche)",
      "choices": [
        "A Nativity scene (or crèche)",
        "La Befana",
        "The National Christmas Tree (at the White House)",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What country is famous for \"Christmas Eve Book Flood\" (Jólabókaflóð), where people give books and read while drinking hot chocolate?",
      "a": "Iceland!",
      "choices": [
        "Iceland!",
        "Norway",
        "London, England",
        "Bowser’s Castle"
      ]
    },
    {
      "q": "In Scotland, what is New Year’s Eve called?",
      "a": "Hogmanay",
      "choices": [
        "Hogmanay",
        "Las Posadas",
        "The Yule Log",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In Venezuela’s capital Caracas, how do some people famously travel to morning Christmas church services?",
      "a": "On roller skates!",
      "choices": [
        "On roller skates!",
        "A Nativity scene (or crèche)",
        "A snow globe",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "What traditional holiday song is sung at midnight on New Year’s Eve around the world?",
      "a": "\"Auld Lang Syne.\"",
      "choices": [
        "\"Auld Lang Syne.\"",
        "\"The Little Drummer Boy\"",
        "\"Jingle Bells\"",
        "\"Peaches\" sung by Bowser"
      ]
    }
  ],
  "treats": [
    {
      "q": "What two snacks are most commonly left out for Santa on Christmas Eve?",
      "a": "Milk and cookies",
      "choices": [
        "Milk and cookies",
        "Pumpkin pie",
        "Hot apple cider",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What flavor is a classic red-and-white striped candy cane?",
      "a": "Peppermint",
      "choices": [
        "Peppermint",
        "Roasted chestnuts",
        "Yule log cake",
        "Garfield’s triple-cheese lasagna"
      ]
    },
    {
      "q": "What kind of spiced cookie is used to build edible Christmas houses?",
      "a": "Gingerbread",
      "choices": [
        "Gingerbread",
        "Sugarplums",
        "Hot apple cider",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "What sweet, creamy holiday drink is often sprinkled with nutmeg?",
      "a": "Eggnog",
      "choices": [
        "Eggnog",
        "Fruitcake",
        "Snowball cookies",
        "Minecraft Golden Apples and Suspicious Stew"
      ]
    },
    {
      "q": "What snack is often left out for Santa’s reindeer?",
      "a": "Carrots",
      "choices": [
        "Carrots",
        "Sugar cookies",
        "Cinnamon (or ginger/nutmeg/cloves)",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What warm chocolate drink is often topped with mini marshmallows in winter?",
      "a": "Hot cocoa (hot chocolate)",
      "choices": [
        "Hot cocoa (hot chocolate)",
        "Chocolate-covered pretzels",
        "Chocolate turtles",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what sweet treat danced in the children’s heads?",
      "a": "Sugarplums",
      "choices": [
        "Sugarplums",
        "Peppermint bark",
        "Latkes",
        "Garfield’s triple-cheese lasagna"
      ]
    },
    {
      "q": "What dense holiday cake is famous for being packed with candied fruit and nuts?",
      "a": "Fruitcake",
      "choices": [
        "Fruitcake",
        "Eggnog",
        "Royal icing (frosting)",
        "A Roblox Bloxy Cola"
      ]
    },
    {
      "q": "What nut is famously \"roasting on an open fire\" during Christmas?",
      "a": "Chestnuts",
      "choices": [
        "Chestnuts",
        "Hot chocolate",
        "Pumpkin pie",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "What letter does a candy cane look like when you turn it upside down?",
      "a": "The letter \"J\"",
      "choices": [
        "The letter \"J\"",
        "Mince pies",
        "Carrots",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What sticky, sweet frosting is used like glue to hold a gingerbread house together?",
      "a": "Royal icing (frosting)",
      "choices": [
        "Royal icing (frosting)",
        "Hot cocoa (hot chocolate)",
        "Panettone",
        "Ninja Turtles’ anchovy-and-marshmallow pizza"
      ]
    },
    {
      "q": "What French Christmas cake is rolled up and frosted to look like a real wooden log?",
      "a": "A Yule Log cake (Bûche de Noël)",
      "choices": [
        "A Yule Log cake (Bûche de Noël)",
        "Snowball cookies",
        "Sugarplums",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What tall, sweet Italian holiday bread is studded with raisins and candied orange peel?",
      "a": "Panettone",
      "choices": [
        "Panettone",
        "Cinnamon rolls",
        "Peppermint bark",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What warm spiced apple drink is popular at Christmas markets and winter parties?",
      "a": "Hot apple cider",
      "choices": [
        "Hot apple cider",
        "Sugarplums",
        "Sugar cookies",
        "A Roblox Bloxy Cola"
      ]
    },
    {
      "q": "What crunchy red-and-white layered chocolate-and-candy treat is popular in December?",
      "a": "Peppermint bark",
      "choices": [
        "Peppermint bark",
        "Cinnamon rolls",
        "Latkes",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What chewy, colorful candies are often used as \"roof tiles\" or \"buttons\" on gingerbread men?",
      "a": "Gumdrops (or M&Ms)",
      "choices": [
        "Gumdrops (or M&Ms)",
        "Chocolate fudge",
        "Milk and cookies",
        "Minecraft Golden Apples and Suspicious Stew"
      ]
    },
    {
      "q": "What two colors are traditional Christmas M&Ms?",
      "a": "Red and green",
      "choices": [
        "Red and green",
        "Snow white",
        "Sprinkles",
        "Sonic Speed Blue"
      ]
    },
    {
      "q": "In Mexico, what traditional corn-dough dish wrapped in corn husks is eaten at Christmas?",
      "a": "Tamales",
      "choices": [
        "Tamales",
        "Panettone",
        "Fudge",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What tart red berry is cooked into a famous sauce for Christmas dinner?",
      "a": "Cranberries",
      "choices": [
        "Cranberries",
        "Peppermint mocha (or peppermint hot chocolate)",
        "Sugar cookies",
        "Minecraft Golden Apples and Suspicious Stew"
      ]
    },
    {
      "q": "What round, soft cookies rolled in powdered sugar look like little snowballs?",
      "a": "Snowball cookies (or Russian tea cakes)",
      "choices": [
        "Snowball cookies (or Russian tea cakes)",
        "Puppy Chow (Muddy Buddies)",
        "Fruitcake",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "What rich, square chocolate candy is often given in holiday tins?",
      "a": "Fudge",
      "choices": [
        "Fudge",
        "Peppermint bark",
        "Caramel popcorn",
        "A Roblox Bloxy Cola"
      ]
    },
    {
      "q": "What spiced cookies are cut into shapes like stars, trees, and bells and decorated with sprinkles?",
      "a": "Sugar cookies",
      "choices": [
        "Sugar cookies",
        "Puppy Chow (Muddy Buddies)",
        "Fruitcake",
        "Fortnite Slurp Juice and Shield Potions"
      ]
    },
    {
      "q": "What classic British Christmas dessert is sometimes set on fire before serving?",
      "a": "Christmas pudding (figgy pudding)",
      "choices": [
        "Christmas pudding (figgy pudding)",
        "Molasses",
        "Eggnog",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What little sweet British holiday pies are filled with spiced dried fruit?",
      "a": "Mince pies",
      "choices": [
        "Mince pies",
        "Royal icing (frosting)",
        "Cranberries",
        "Minecraft Baked Potatoes"
      ]
    },
    {
      "q": "What large roasted bird is the most popular Christmas dinner centerpiece in the UK and many U.S. homes?",
      "a": "Roast turkey (or roast ham/goose)",
      "choices": [
        "Roast turkey (or roast ham/goose)",
        "Peppermint bark",
        "Latkes",
        "Scooby Snacks and pizza"
      ]
    },
    {
      "q": "What warm, cinnamon-rolled pastry is a favorite Christmas morning breakfast?",
      "a": "Cinnamon rolls",
      "choices": [
        "Cinnamon rolls",
        "Molasses",
        "Eggnog",
        "Krabby Patties with extra pickles"
      ]
    },
    {
      "q": "What crunchy snack is sometimes strung together with cranberries to make Christmas tree garland?",
      "a": "Popcorn",
      "choices": [
        "Popcorn",
        "Figgy pudding",
        "Chocolate fudge",
        "Fortnite Slurp Juice and Shield Potions"
      ]
    },
    {
      "q": "What popular holiday cookie has a Hershey’s Kiss pressed right into the center?",
      "a": "Peanut Butter Blossoms",
      "choices": [
        "Peanut Butter Blossoms",
        "Snowball cookies",
        "Sugarplums",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What sweet brown spice gives gingerbread, snickerdoodles, and cider their cozy smell?",
      "a": "Cinnamon (or ginger/nutmeg/cloves)",
      "choices": [
        "Cinnamon (or ginger/nutmeg/cloves)",
        "Peppermint bark",
        "Christmas pudding (figgy pudding)",
        "Minecraft Baked Potatoes"
      ]
    },
    {
      "q": "What chocolate-covered fruit is a classic stocking stuffer that you whack on the table to break into slices?",
      "a": "A chocolate orange!",
      "choices": [
        "A chocolate orange!",
        "Molasses",
        "Eggnog",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What shiny gold-wrapped round candies look like little coins in stockings?",
      "a": "Chocolate coins (gelt)",
      "choices": [
        "Chocolate coins (gelt)",
        "Hot apple cider",
        "Eggnog",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What creamy white topping is often sprayed on top of hot chocolate?",
      "a": "Whipped cream",
      "choices": [
        "Whipped cream",
        "Toffee (English toffee)",
        "Peppermint candy canes",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "What sweet holiday bark is made by melting white chocolate and sprinkling crushed candy canes on top?",
      "a": "Peppermint bark",
      "choices": [
        "Peppermint bark",
        "Cranberry sauce",
        "Panettone",
        "Krabby Patties with extra pickles"
      ]
    },
    {
      "q": "What traditional German Christmas bread is dusted heavily with powdered sugar to look like snow?",
      "a": "Stollen",
      "choices": [
        "Stollen",
        "Eggnog",
        "Royal icing (frosting)",
        "Garfield’s triple-cheese lasagna"
      ]
    },
    {
      "q": "What sweet roasted nuts coated in cinnamon sugar are sold in cones at winter fairs?",
      "a": "Candied almonds (or pecans)",
      "choices": [
        "Candied almonds (or pecans)",
        "Sugar cookies",
        "Peppermint bark",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What holiday treat is made by dipping pretzel rods in melted chocolate and holiday sprinkles?",
      "a": "Chocolate-covered pretzels",
      "choices": [
        "Chocolate-covered pretzels",
        "Puppy Chow (Muddy Buddies)",
        "Fruitcake",
        "Minecraft Baked Potatoes"
      ]
    },
    {
      "q": "What frozen creamy dessert flavor turns green or pink with crushed candy canes in December?",
      "a": "Peppermint ice cream",
      "choices": [
        "Peppermint ice cream",
        "Cranberry sauce",
        "Panettone",
        "Pikachu’s favorite ketchup bottle"
      ]
    },
    {
      "q": "What two spices are combined in \"gingerbread\" besides ginger?",
      "a": "Cinnamon, nutmeg, or cloves (any two!)",
      "choices": [
        "Cinnamon, nutmeg, or cloves (any two!)",
        "Panettone",
        "Gingerbread",
        "A Roblox Bloxy Cola"
      ]
    },
    {
      "q": "What round, flaky holiday pie is filled with spiced orange squash?",
      "a": "Pumpkin pie",
      "choices": [
        "Pumpkin pie",
        "Cranberry sauce",
        "Panettone",
        "Krabby Patties with extra pickles"
      ]
    },
    {
      "q": "What crispy fried potato pancakes are a traditional winter treat during Hanukkah?",
      "a": "Latkes",
      "choices": [
        "Latkes",
        "Fruitcake",
        "Peppermint bark",
        "Garfield’s triple-cheese lasagna"
      ]
    },
    {
      "q": "What warm drink in Mexico is made with cinnamon, fruit, and sugarcane at Christmas?",
      "a": "Ponche Navideño",
      "choices": [
        "Ponche Navideño",
        "Panettone",
        "Gingerbread",
        "Scooby Snacks and pizza"
      ]
    },
    {
      "q": "What fluffy, roasted-over-the-fire treat is also dropped into mugs of hot cocoa?",
      "a": "Marshmallows",
      "choices": [
        "Marshmallows",
        "Snowball cookies",
        "Sugarplums",
        "Krabby Patties with extra pickles"
      ]
    },
    {
      "q": "What colorful little sugar pieces are shaken on top of frosted Christmas cookies?",
      "a": "Sprinkles",
      "choices": [
        "Sprinkles",
        "Black",
        "Silver",
        "Pikachu Electric Yellow"
      ]
    },
    {
      "q": "What sweet, chewy caramel-and-chocolate nut clusters are shaped like slow reptiles?",
      "a": "Chocolate turtles",
      "choices": [
        "Chocolate turtles",
        "Fruitcake",
        "Snowball cookies",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What crunchy sweet treat is made by cooking butter and sugar until hard and topping it with chocolate and nuts?",
      "a": "Toffee (English toffee)",
      "choices": [
        "Toffee (English toffee)",
        "Peppermint",
        "Chestnuts",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What traditional English side dish of tiny green cabbage-like vegetables is served at Christmas dinner?",
      "a": "Brussels sprouts",
      "choices": [
        "Brussels sprouts",
        "Chocolate coins (gelt)",
        "Cinnamon, nutmeg, or cloves (any two!)",
        "Minecraft Golden Apples and Suspicious Stew"
      ]
    },
    {
      "q": "What sweet reddish-brown syrup is used to make gingerbread dough dark and rich?",
      "a": "Molasses",
      "choices": [
        "Molasses",
        "Cinnamon rolls",
        "Mince pies",
        "Shrek’s swamp onion soup"
      ]
    },
    {
      "q": "What popular winter drink at coffee shops combines espresso, milk, and candy-cane flavor?",
      "a": "Peppermint mocha (or peppermint hot chocolate)",
      "choices": [
        "Peppermint mocha (or peppermint hot chocolate)",
        "Fruitcake",
        "Snowball cookies",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What little chocolate-dipped cereal snack mix dusted with powdered sugar is also called \"Reindeer Chow\"?",
      "a": "Puppy Chow (Muddy Buddies)",
      "choices": [
        "Puppy Chow (Muddy Buddies)",
        "Tamales",
        "Roast turkey (or roast ham/goose)",
        "Super Mario Fire Flowers"
      ]
    },
    {
      "q": "What fruit is traditionally placed in the toe of a Christmas stocking in many families?",
      "a": "An orange (or tangerine)",
      "choices": [
        "An orange (or tangerine)",
        "Popcorn",
        "Stollen",
        "Bluey’s Pavlova"
      ]
    }
  ],
  "winter": [
    {
      "q": "How many sides (or points) does a real snowflake almost always have?",
      "a": "Six sides",
      "choices": [
        "Six sides",
        "8",
        "32",
        "67 (according to a Roblox calculator)"
      ]
    },
    {
      "q": "At what temperature in Fahrenheit does water freeze into ice?",
      "a": "32 degrees Fahrenheit (0°C)",
      "choices": [
        "32 degrees Fahrenheit (0°C)",
        "24",
        "4",
        "1,000,000 (if MrBeast is counting)"
      ]
    },
    {
      "q": "What is the shortest day of the year in the Northern Hemisphere called?",
      "a": "The Winter Solstice",
      "choices": [
        "The Winter Solstice",
        "Curling",
        "An iceberg",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What kind of trees stay green all winter long?",
      "a": "Evergreen trees (like pine, spruce, and fir)",
      "choices": [
        "Evergreen trees (like pine, spruce, and fir)",
        "An avalanche",
        "When blowing snow is so thick you can barely see anything around you",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What do we call a severe winter storm with strong winds and blowing snow?",
      "a": "A blizzard",
      "choices": [
        "A blizzard",
        "Evergreen trees (like pine, spruce, and fir)",
        "Snowboarding",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "Where in the world do wild polar bears live?",
      "a": "The Arctic (near the North Pole)",
      "choices": [
        "The Arctic (near the North Pole)",
        "Spain",
        "Germany",
        "A Roblox Adopt Me server"
      ]
    },
    {
      "q": "What are the colorful lights seen in the winter night sky near the North Pole called?",
      "a": "The Northern Lights (Aurora Borealis)",
      "choices": [
        "The Northern Lights (Aurora Borealis)",
        "Ice skates",
        "A silver sleigh bell",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "What word describes animals like bears sleeping deeply through the winter?",
      "a": "Hibernation",
      "choices": [
        "Hibernation",
        "Antarctica",
        "Solid (it is frozen water crystals!)",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What type of bird that cannot fly lives near the South Pole in icy weather?",
      "a": "A penguin",
      "choices": [
        "A penguin",
        "A red cardinal",
        "Siberian Husky (or Alaskan Malamute)",
        "Pikachu"
      ]
    },
    {
      "q": "What frozen hanging spikes of ice form on roof edges in winter?",
      "a": "Icicles",
      "choices": [
        "Icicles",
        "Each follows a slightly different path through the clouds",
        "Pinecones",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What is the coldest continent on Earth?",
      "a": "Antarctica",
      "choices": [
        "Antarctica",
        "How cold the air feels on your skin because of the wind",
        "The Yeti (Abominable Snowman)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What color is a polar bear’s skin underneath its white-looking fur?",
      "a": "Black!",
      "choices": [
        "Black!",
        "Gold",
        "Evergreen",
        "Fortnite Storm Purple"
      ]
    },
    {
      "q": "What small Arctic fox changes its fur color to white in winter for camouflage?",
      "a": "The Arctic fox",
      "choices": [
        "The Arctic fox",
        "An Emperor penguin",
        "A harp seal",
        "Perry the Platypus"
      ]
    },
    {
      "q": "What winter sport uses two long wooden or fiberglass boards strapped to your boots to glide down mountains?",
      "a": "Skiing",
      "choices": [
        "Skiing",
        "Sleet",
        "Snowshoes",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "What winter sport uses a single board strapped to both feet to ride down snowy slopes?",
      "a": "Snowboarding",
      "choices": [
        "Snowboarding",
        "A snow globe",
        "An Advent calendar",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What winter sport is played on ice with sticks and a black rubber puck?",
      "a": "Ice hockey",
      "choices": [
        "Ice hockey",
        "Antarctica",
        "Solid (it is frozen water crystals!)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What winter Olympic sport involves sliding heavy stones across ice while teammates sweep in front of them?",
      "a": "Curling",
      "choices": [
        "Curling",
        "A blizzard",
        "Ice hockey",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What domed shelter is built out of blocks of packed snow?",
      "a": "An igloo",
      "choices": [
        "An igloo",
        "Curling",
        "An iceberg",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What word describes birds flying south to warmer places for the winter?",
      "a": "Migration",
      "choices": [
        "Migration",
        "Snowboarding",
        "Frost",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What state of matter is snow: solid, liquid, or gas?",
      "a": "Solid (it is frozen water crystals!)",
      "choices": [
        "Solid (it is frozen water crystals!)",
        "A pair of mittens",
        "A pair of ice skates",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What frozen pellets of ice fall from the sky during a wintry mix that is smaller than hail?",
      "a": "Sleet",
      "choices": [
        "Sleet",
        "Curling",
        "An iceberg",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What thin, feathery layer of ice crystals forms on grass and car windows on cold mornings?",
      "a": "Frost",
      "choices": [
        "Frost",
        "Ice skates",
        "A silver sleigh bell",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What is the giant, slowly moving river of ice found in mountains and polar regions called?",
      "a": "A glacier",
      "choices": [
        "A glacier",
        "Frost",
        "Each follows a slightly different path through the clouds",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "What huge floating chunk of ice breaks off a glacier into the ocean?",
      "a": "An iceberg",
      "choices": [
        "An iceberg",
        "An avalanche",
        "When blowing snow is so thick you can barely see anything around you",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What do we call a sudden massive slide of snow rushing down a mountainside?",
      "a": "An avalanche",
      "choices": [
        "An avalanche",
        "A pair of mittens",
        "A pair of ice skates",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In what month does winter officially begin in the Northern Hemisphere?",
      "a": "December (around December 21st)",
      "choices": [
        "December (around December 21st)",
        "December 1st",
        "January 1st",
        "February 30th (on the Roblox calendar)"
      ]
    },
    {
      "q": "In what month does winter officially end in the Northern Hemisphere?",
      "a": "March (around March 20th)",
      "choices": [
        "March (around March 20th)",
        "December 31st",
        "December 13th",
        "Minecraft Update Day"
      ]
    },
    {
      "q": "What warm winter gear covers your hands with one big pocket for your four fingers and one for your thumb?",
      "a": "Mittens",
      "choices": [
        "Mittens",
        "Yule log cake",
        "Gingerbread cookies",
        "Bluey’s Pavlova"
      ]
    },
    {
      "q": "What long knitted cloth do you wrap around your neck to stay warm in the snow?",
      "a": "A scarf",
      "choices": [
        "A scarf",
        "Punxsutawney Phil",
        "A string of tinsel",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "What flat wooden or plastic ride do kids sit on to zoom down snowy hills?",
      "a": "A sled (or toboggan)",
      "choices": [
        "A sled (or toboggan)",
        "Icicles",
        "Migration",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What wide, racket-shaped footwear helps people walk on top of deep snow without sinking?",
      "a": "Snowshoes",
      "choices": [
        "Snowshoes",
        "An Advent calendar",
        "A blizzard",
        "A Poké Ball"
      ]
    },
    {
      "q": "What white, snowy owl species lives in the Arctic tundra?",
      "a": "The Snowy Owl",
      "choices": [
        "The Snowy Owl",
        "A caribou",
        "A red cardinal",
        "A Fortnite Llama Piñata"
      ]
    },
    {
      "q": "What marine mammal with long white tusks lives in the icy Arctic Ocean?",
      "a": "A walrus",
      "choices": [
        "A walrus",
        "The Arctic fox",
        "An Emperor penguin",
        "A Minecraft Pink Sheep"
      ]
    },
    {
      "q": "What Arctic whale is famous for having a long spiral \"unicorn\" tusk?",
      "a": "A narwhal",
      "choices": [
        "A narwhal",
        "A polar bear",
        "A penguin",
        "Scooby-Doo"
      ]
    },
    {
      "q": "Why are no two real snowflakes ever completely identical?",
      "a": "Each follows a slightly different path through the clouds",
      "choices": [
        "Each follows a slightly different path through the clouds",
        "Punxsutawney Phil",
        "A string of tinsel",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What do you call the playful shape you make by lying on your back in the snow and waving your arms and legs?",
      "a": "A snow angel!",
      "choices": [
        "A snow angel!",
        "Antarctica",
        "Solid (it is frozen water crystals!)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What color is real snow actually? (Hint: ice crystals are clear, so why does snow look white?)",
      "a": "Clear/translucent — it looks white because it reflects all colors of sunlight!",
      "choices": [
        "Clear/translucent — it looks white because it reflects all colors of sunlight!",
        "Black",
        "Silver",
        "Pikachu Electric Yellow"
      ]
    },
    {
      "q": "What is the \"wind chill\" factor you hear on winter weather reports?",
      "a": "How cold the air feels on your skin because of the wind",
      "choices": [
        "How cold the air feels on your skin because of the wind",
        "A star tree topper",
        "A peppermint stick",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What is a \"whiteout\" during a snowstorm?",
      "a": "When blowing snow is so thick you can barely see anything around you",
      "choices": [
        "When blowing snow is so thick you can barely see anything around you",
        "Nuts and acorns",
        "Punxsutawney Phil",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "What famous cold-weather dog breed was bred to pull sleds across the snow?",
      "a": "Siberian Husky (or Alaskan Malamute)",
      "choices": [
        "Siberian Husky (or Alaskan Malamute)",
        "A reindeer",
        "The Snowy Owl",
        "Baby Yoda (Grogu) in a hovering pram"
      ]
    },
    {
      "q": "What do squirrels gather and bury in the fall so they have food to eat in winter?",
      "a": "Nuts and acorns",
      "choices": [
        "Nuts and acorns",
        "Hibernation",
        "An igloo",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "Which U.S. state gets the most snowfall on average — Alaska or Florida?",
      "a": "Alaska! (Easy warm-up!)",
      "choices": [
        "Alaska! (Easy warm-up!)",
        "Italy",
        "The Netherlands",
        "Shrek’s swamp"
      ]
    },
    {
      "q": "What metal-bladed shoes let you glide across a frozen pond or rink?",
      "a": "Ice skates",
      "choices": [
        "Ice skates",
        "A silver sleigh bell",
        "A star tree topper",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What happens to most puddles outside when the temperature drops below 32°F?",
      "a": "They freeze into solid ice",
      "choices": [
        "They freeze into solid ice",
        "The South Pole (Antarctica is higher and covered in thick land ice)",
        "A nutcracker soldier",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What are the seed-bearing woody cones that fall from pine trees called?",
      "a": "Pinecones",
      "choices": [
        "Pinecones",
        "A string of tinsel",
        "A poinsettia",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "Which pole is actually colder on average: the North Pole or the South Pole?",
      "a": "The South Pole (Antarctica is higher and covered in thick land ice)",
      "choices": [
        "The South Pole (Antarctica is higher and covered in thick land ice)",
        "How cold the air feels on your skin because of the wind",
        "The Yeti (Abominable Snowman)",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What big furry animal lives in the snowy mountains and is also a famous mythical winter creature? (Hint: Yeti)",
      "a": "The Yeti (Abominable Snowman)",
      "choices": [
        "The Yeti (Abominable Snowman)",
        "Curling",
        "An iceberg",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What do we call the tiny water droplets in the air that freeze onto tree branches in freezing fog?",
      "a": "Rime ice (or hoarfrost)",
      "choices": [
        "Rime ice (or hoarfrost)",
        "The Yeti (Abominable Snowman)",
        "A snow globe",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What famous groundhog in Pennsylvania predicts whether there will be six more weeks of winter?",
      "a": "Punxsutawney Phil",
      "choices": [
        "Punxsutawney Phil",
        "Each follows a slightly different path through the clouds",
        "Pinecones",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What is the tallest penguin species, living in Antarctica through the freezing winter?",
      "a": "The Emperor Penguin",
      "choices": [
        "The Emperor Penguin",
        "The Arctic fox",
        "An Emperor penguin",
        "Pikachu"
      ]
    }
  ],
  "stories": [
    {
      "q": "Who is the grumpy old miser in Charles Dickens’s \"A Christmas Carol\"?",
      "a": "Ebenezer Scrooge",
      "choices": [
        "Ebenezer Scrooge",
        "Charles Dickens",
        "Kevin McCallister",
        "Garfield complaining about Mondays"
      ]
    },
    {
      "q": "How many ghosts visit Ebenezer Scrooge on Christmas Eve (including Jacob Marley)?",
      "a": "Four ghosts (Marley + Past, Present, and Yet to Come)",
      "choices": [
        "Four ghosts (Marley + Past, Present, and Yet to Come)",
        "32",
        "6",
        "42 Minecraft emeralds"
      ]
    },
    {
      "q": "What is the famous opening line of \"A Visit from St. Nicholas\"?",
      "a": "\"'Twas the night before Christmas, when all through the house...\"",
      "choices": [
        "\"'Twas the night before Christmas, when all through the house...\"",
        "\"God bless us, every one!\"",
        "\"Merry Christmas to all!\"",
        "\"Gotta go fast!\" (Sonic)"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" what is the name of Bob Cratchit’s youngest son?",
      "a": "Tiny Tim",
      "choices": [
        "Tiny Tim",
        "Old Man Marley",
        "Fred",
        "Bowser from Super Mario"
      ]
    },
    {
      "q": "Who wrote the book \"How the Grinch Stole Christmas!\"?",
      "a": "Dr. Seuss",
      "choices": [
        "Dr. Seuss",
        "Uncle Drosselmeyer",
        "Old Man Marley",
        "Spider-Man swinging down the chimney"
      ]
    },
    {
      "q": "In \"The Nutcracker,\" what villain does the Nutcracker battle?",
      "a": "The Mouse King",
      "choices": [
        "The Mouse King",
        "His father’s Invisibility Cloak",
        "A silver sleigh bell",
        "A Poké Ball"
      ]
    },
    {
      "q": "What does Scrooge famously say when people wish him \"Merry Christmas\"?",
      "a": "\"Bah! Humbug!\"",
      "choices": [
        "\"Bah! Humbug!\"",
        "Joyeux Noël!",
        "\"Jingle all the way!\"",
        "\"I’m ready! I’m ready!\" (SpongeBob)"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what creature was \"not stirring\"?",
      "a": "Not even a mouse",
      "choices": [
        "Not even a mouse",
        "A red cardinal",
        "A Siberian husky",
        "A Minecraft Pink Sheep"
      ]
    },
    {
      "q": "In \"The Polar Express\" book, who is the author and illustrator?",
      "a": "Chris Van Allsburg",
      "choices": [
        "Chris Van Allsburg",
        "When a child loves it for a long, long time",
        "Tiny new clothes and tiny shoes",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" how many sizes did the Grinch’s heart grow?",
      "a": "Three sizes",
      "choices": [
        "Three sizes",
        "9",
        "36",
        "Over 9,000!"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" what is Tiny Tim’s famous closing blessing?",
      "a": "\"God bless us, every one!\"",
      "choices": [
        "\"God bless us, every one!\"",
        "Frohe Weihnachten!",
        "\"Ho, ho, ho!\"",
        "\"I’m ready! I’m ready!\" (SpongeBob)"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" who was Scrooge’s old business partner who returns wrapped in chains?",
      "a": "Jacob Marley",
      "choices": [
        "Jacob Marley",
        "A red stocking",
        "A pair of mittens",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" what giant bird does Scrooge buy for the Cratchit family on Christmas morning?",
      "a": "The biggest prize turkey in the shop",
      "choices": [
        "The biggest prize turkey in the shop",
        "A poinsettia",
        "Uncle Drosselmeyer",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" what is the name of Scrooge’s cheerful nephew?",
      "a": "Fred",
      "choices": [
        "Fred",
        "Frosty the Snowman",
        "Father Christmas",
        "Taylor Swift on the Eras Tour"
      ]
    },
    {
      "q": "In \"The Nutcracker,\" what is the name of the young girl who receives the Nutcracker doll?",
      "a": "Clara (or Marie in the original story)",
      "choices": [
        "Clara (or Marie in the original story)",
        "Dr. Seuss",
        "Jack Frost",
        "Darth Vader with a candy-cane lightsaber"
      ]
    },
    {
      "q": "In \"The Nutcracker,\" who rules the Land of Sweets?",
      "a": "The Sugar Plum Fairy",
      "choices": [
        "The Sugar Plum Fairy",
        "Yukon Cornelius",
        "Jacob Marley",
        "Spider-Man swinging down the chimney"
      ]
    },
    {
      "q": "In \"The Nutcracker,\" what mysterious toymaker gives Clara the Nutcracker?",
      "a": "Uncle Drosselmeyer",
      "choices": [
        "Uncle Drosselmeyer",
        "A string of tinsel",
        "A poinsettia",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what were the stockings hung by the chimney with?",
      "a": "With care (\"in hopes that St. Nicholas soon would be there\")",
      "choices": [
        "With care (\"in hopes that St. Nicholas soon would be there\")",
        "A golden ornament",
        "Chris Van Allsburg",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what did Mama wear in bed? \"Mamma in her...\"",
      "a": "Kerchief (and I in my cap)",
      "choices": [
        "Kerchief (and I in my cap)",
        "Uncle Drosselmeyer",
        "Only those who truly believe",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what did St. Nick’s clothes get covered with from coming down the chimney?",
      "a": "Ashes and soot",
      "choices": [
        "Ashes and soot",
        "The White Witch",
        "They give it to a poor, hungry neighbor family (the Hummels)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what are the very last words Santa shouts as he drives out of sight?",
      "a": "\"Happy Christmas to all, and to all a good-night!\"",
      "choices": [
        "\"Happy Christmas to all, and to all a good-night!\"",
        "\"Ho, ho, ho!\"",
        "¡Feliz Navidad!",
        "\"Banana!\" (Minions)"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" what does the Grinch tie to Max’s head to make him look like a reindeer?",
      "a": "A single big antler (branch)",
      "choices": [
        "A single big antler (branch)",
        "A string of tinsel",
        "A poinsettia",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" what is the funny name of the Whos’ Christmas feast meat?",
      "a": "Roast Beast",
      "choices": [
        "Roast Beast",
        "A wooden sled",
        "The Mouse King",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" what did the Whos still do on Christmas morning even without presents?",
      "a": "They joined hands and sang together!",
      "choices": [
        "They joined hands and sang together!",
        "His father’s Invisibility Cloak",
        "A silver sleigh bell",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"The Polar Express,\" who can still hear the silver sleigh bell ring?",
      "a": "Only those who truly believe",
      "choices": [
        "Only those who truly believe",
        "A holly branch",
        "The biggest prize turkey in the shop",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"The Gift of the Magi,\" what two prized possessions do Della and Jim sell to buy gifts for each other?",
      "a": "Della’s long hair and Jim’s gold pocket watch",
      "choices": [
        "Della’s long hair and Jim’s gold pocket watch",
        "Chris Van Allsburg",
        "A single big antler (branch)",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"The Gift of the Magi,\" what gift does Jim buy for Della?",
      "a": "Jeweled combs for her hair",
      "choices": [
        "Jeweled combs for her hair",
        "Father Christmas",
        "A knitted sweater with their first initial on it",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"The Gift of the Magi,\" what gift does Della buy for Jim?",
      "a": "A platinum chain for his pocket watch",
      "choices": [
        "A platinum chain for his pocket watch",
        "The Mouse King",
        "Ashes and soot",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"The Best Christmas Pageant Ever,\" what is the last name of the wild, mischievous kids who take over the pageant?",
      "a": "The Herdmans",
      "choices": [
        "The Herdmans",
        "A pair of ice skates",
        "Kerchief (and I in my cap)",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"The Velveteen Rabbit,\" how does a toy become \"Real\" according to the Skin Horse?",
      "a": "When a child loves it for a long, long time",
      "choices": [
        "When a child loves it for a long, long time",
        "So he won’t sleep through Christmas while hibernating!",
        "A snow globe",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"The Snowman\" by Raymond Briggs, what magical thing happens to the boy’s snowman at midnight?",
      "a": "He comes to life and flies with the boy to a snowman party!",
      "choices": [
        "He comes to life and flies with the boy to a snowman party!",
        "Father Christmas",
        "A knitted sweater with their first initial on it",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"The Chronicles of Narnia: The Lion, the Witch and the Wardrobe,\" who keeps Narnia in \"always winter and never Christmas\"?",
      "a": "The White Witch",
      "choices": [
        "The White Witch",
        "So he won’t sleep through Christmas while hibernating!",
        "A snow globe",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "In \"The Lion, the Witch and the Wardrobe,\" who arrives in Narnia when the winter spell begins to break, bringing gifts for the children?",
      "a": "Father Christmas",
      "choices": [
        "Father Christmas",
        "The White Witch",
        "They give it to a poor, hungry neighbor family (the Hummels)",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"A Boy Called Christmas\" by Matt Haig, what is the young boy’s real name?",
      "a": "Nikolas",
      "choices": [
        "Nikolas",
        "A single big antler (branch)",
        "The Herdmans",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "In \"A Boy Called Christmas,\" what tiny pet mouse travels with Nikolas?",
      "a": "Miika",
      "choices": [
        "Miika",
        "A nutcracker soldier",
        "A golden ornament",
        "A Poké Ball"
      ]
    },
    {
      "q": "In \"The Christmas Pig\" by J.K. Rowling, what is the name of Jack’s beloved lost stuffed pig?",
      "a": "Dur Pig (DP)",
      "choices": [
        "Dur Pig (DP)",
        "Linus Van Pelt",
        "Ralphie Parker",
        "Squidward Tentacles"
      ]
    },
    {
      "q": "In \"The Elves and the Shoemaker,\" what do the tiny elves secretly make every night for the poor shoemaker?",
      "a": "Beautiful pairs of shoes",
      "choices": [
        "Beautiful pairs of shoes",
        "Kerchief (and I in my cap)",
        "Jeweled combs for her hair",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In \"The Elves and the Shoemaker,\" what gift do the shoemaker and his wife make to thank the elves?",
      "a": "Tiny new clothes and tiny shoes",
      "choices": [
        "Tiny new clothes and tiny shoes",
        "The biggest prize turkey in the shop",
        "They joined hands and sang together!",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"The Little Match Girl\" by Hans Christian Andersen, what does the girl light to stay warm on New Year’s Eve?",
      "a": "Matches",
      "choices": [
        "Matches",
        "Kerchief (and I in my cap)",
        "Jeweled combs for her hair",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"Little Women,\" what generous thing do the March sisters do with their Christmas morning breakfast?",
      "a": "They give it to a poor, hungry neighbor family (the Hummels)",
      "choices": [
        "They give it to a poor, hungry neighbor family (the Hummels)",
        "The Mouse King",
        "Ashes and soot",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "In \"Harry Potter and the Sorcerer’s Stone,\" what homemade Christmas gift does Mrs. Weasley knit for Harry and her kids every year?",
      "a": "A knitted sweater with their first initial on it",
      "choices": [
        "A knitted sweater with their first initial on it",
        "A nutcracker soldier",
        "A golden ornament",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"Harry Potter and the Sorcerer’s Stone,\" what magical item does Harry receive for Christmas from an anonymous giver?",
      "a": "His father’s Invisibility Cloak",
      "choices": [
        "His father’s Invisibility Cloak",
        "An evergreen wreath",
        "A wooden sled",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "In \"The Fir Tree\" by Hans Christian Andersen, what does the little evergreen tree dream of becoming?",
      "a": "A tall, grand Christmas tree",
      "choices": [
        "A tall, grand Christmas tree",
        "Roast Beast",
        "When a child loves it for a long, long time",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"Olive, the Other Reindeer,\" what kind of animal is Olive?",
      "a": "A little dog (a Jack Russell terrier)!",
      "choices": [
        "A little dog (a Jack Russell terrier)!",
        "Tiny new clothes and tiny shoes",
        "\"All of the other reindeer\" (\"Olive, the other reindeer\")",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "In \"Olive, the Other Reindeer,\" what song lyric does Olive mishear that makes her think she is a reindeer?",
      "a": "\"All of the other reindeer\" (\"Olive, the other reindeer\")",
      "choices": [
        "\"All of the other reindeer\" (\"Olive, the other reindeer\")",
        "A red stocking",
        "A pair of mittens",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "In \"Bear Stays Up for Christmas,\" why do Bear’s woodland friends keep waking him up?",
      "a": "So he won’t sleep through Christmas while hibernating!",
      "choices": [
        "So he won’t sleep through Christmas while hibernating!",
        "They joined hands and sang together!",
        "He comes to life and flies with the boy to a snowman party!",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "In \"How the Grinch Stole Christmas,\" what was the one tiny thing the Grinch left behind in Cindy Lou’s house?",
      "a": "A crumb too small for a mouse",
      "choices": [
        "A crumb too small for a mouse",
        "An evergreen wreath",
        "A wooden sled",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "Who wrote \"A Christmas Carol\" in 1843?",
      "a": "Charles Dickens",
      "choices": [
        "Charles Dickens",
        "Ralphie Parker",
        "Ebenezer Scrooge",
        "SpongeBob SquarePants"
      ]
    },
    {
      "q": "In \"The Night Before Christmas,\" what did the moon on the breast of the new-fallen snow give to objects below?",
      "a": "The lustre of midday",
      "choices": [
        "The lustre of midday",
        "He comes to life and flies with the boy to a snowman party!",
        "Matches",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "In \"A Christmas Carol,\" which ghost never speaks a single word?",
      "a": "The Ghost of Christmas Yet to Come",
      "choices": [
        "The Ghost of Christmas Yet to Come",
        "Hermey the Elf",
        "Saint Nicholas",
        "Luigi hiding behind the tree"
      ]
    }
  ],
  "northpole": [
    {
      "q": "What helpers build all the toys in Santa’s workshop?",
      "a": "Elves",
      "choices": [
        "Elves",
        "Orna-mints!",
        "A dreidel",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What is the name of the famous ballet often performed at Christmas time?",
      "a": "The Nutcracker",
      "choices": [
        "The Nutcracker",
        "Uncle Drosselmeyer",
        "Old Man Marley",
        "Garfield complaining about Mondays"
      ]
    },
    {
      "q": "What shiny silver strands are often draped on Christmas trees?",
      "a": "Tinsel",
      "choices": [
        "Tinsel",
        "A tree skirt",
        "January (January 5th / 6th)!",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What do you put on the very top of a Christmas tree? (Name one common topper)",
      "a": "A star or an angel",
      "choices": [
        "A star or an angel",
        "Tinsel",
        "Ornaments (baubles)",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What color are the berries on a holly branch?",
      "a": "Red",
      "choices": [
        "Red",
        "Black",
        "Snow white",
        "SpongeBob SquarePants Yellow"
      ]
    },
    {
      "q": "What are the three traditional colors of Christmas?",
      "a": "Red, green, and gold (or white)",
      "choices": [
        "Red, green, and gold (or white)",
        "Crimson red",
        "Emerald green",
        "Mario Mushroom Red-and-Polka-Dot"
      ]
    },
    {
      "q": "What festive ring of evergreen branches is hung on front doors?",
      "a": "A wreath",
      "choices": [
        "A wreath",
        "A silver sleigh bell",
        "A star tree topper",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "In what month is Christmas celebrated?",
      "a": "December",
      "choices": [
        "December",
        "January 1st",
        "March",
        "Whenever Taylor Swift drops a surprise album"
      ]
    },
    {
      "q": "What date is Christmas Eve?",
      "a": "December 24th",
      "choices": [
        "December 24th",
        "December 26th",
        "December 25th",
        "The 32nd of Nevuary"
      ]
    },
    {
      "q": "What do people call a group of singers going door-to-door singing Christmas songs?",
      "a": "Carolers",
      "choices": [
        "Carolers",
        "New Year’s Eve",
        "A candy cane",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What clear glass dome filled with water and fake snow swirls when you shake it?",
      "a": "A snow globe",
      "choices": [
        "A snow globe",
        "Orna-mints!",
        "A dreidel",
        "A Diamond Pickaxe from Minecraft"
      ]
    },
    {
      "q": "What colorful paper do you use to hide presents before putting them under the tree?",
      "a": "Wrapping paper",
      "choices": [
        "Wrapping paper",
        "Silver",
        "Black",
        "Fortnite Storm Purple"
      ]
    },
    {
      "q": "What sticky item do you need alongside scissors to wrap a Christmas present?",
      "a": "Tape",
      "choices": [
        "Tape",
        "Tinsel",
        "Ornaments (baubles)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What curly or fluffy decoration do you stick on top of a wrapped present?",
      "a": "A bow (or ribbon)",
      "choices": [
        "A bow (or ribbon)",
        "New Year’s Eve",
        "A candy cane",
        "A Fortnite Battle Bus"
      ]
    },
    {
      "q": "What tiny glass or plastic balls are hung on Christmas tree branches?",
      "a": "Ornaments (baubles)",
      "choices": [
        "Ornaments (baubles)",
        "Snow!",
        "Christmas lights (string lights)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "What is the short abbreviation for Christmas that uses the Greek letter \"X\"?",
      "a": "Xmas",
      "choices": [
        "Xmas",
        "Frosted Flakes (or Ice Krispies)!",
        "The North Pole!",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What day of the year is Christmas Day?",
      "a": "December 25th",
      "choices": [
        "December 25th",
        "February",
        "December 21st",
        "Minecraft Update Day"
      ]
    },
    {
      "q": "How many days are there between December 1st and December 25th?",
      "a": "24 days",
      "choices": [
        "24 days",
        "6",
        "24",
        "Zero — the Grinch ate the numbers"
      ]
    },
    {
      "q": "What is the famous name for the Friday right after Thanksgiving when holiday shopping starts?",
      "a": "Black Friday",
      "choices": [
        "Black Friday",
        "A jack-in-the-box (or music box)",
        "A Christmas card",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What silly Christmas clothing item is covered in wild holiday patterns, bells, and pom-poms?",
      "a": "An ugly Christmas sweater!",
      "choices": [
        "An ugly Christmas sweater!",
        "A nutcracker soldier",
        "A golden ornament",
        "A Mario Kart Blue Shell"
      ]
    },
    {
      "q": "Christmas Riddle: What kind of music do elves love to listen to while wrapping presents?",
      "a": "Wrap music!",
      "choices": [
        "Wrap music!",
        "A nutcracker soldier",
        "A golden ornament",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "Christmas Riddle: What do you call a snowman with a six-pack?",
      "a": "An abdominal snowman!",
      "choices": [
        "An abdominal snowman!",
        "A wooden sled",
        "Elves",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "Christmas Riddle: What do snowmen eat for breakfast?",
      "a": "Frosted Flakes (or Ice Krispies)!",
      "choices": [
        "Frosted Flakes (or Ice Krispies)!",
        "A sled (like a Flexible Flyer)",
        "The Polar Express",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "Christmas Riddle: What falls at the North Pole all winter long but never gets hurt?",
      "a": "Snow!",
      "choices": [
        "Snow!",
        "A peppermint stick",
        "A snow globe",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "Christmas Riddle: Where do snowmen keep their money?",
      "a": "In a snowbank!",
      "choices": [
        "In a snowbank!",
        "Finland",
        "The Arctic Circle",
        "The Nether in Minecraft"
      ]
    },
    {
      "q": "Christmas Riddle: What do you get if you cross a snowman and a shark?",
      "a": "Frostbite!",
      "choices": [
        "Frostbite!",
        "A holly branch",
        "A wreath",
        "A Poké Ball"
      ]
    },
    {
      "q": "Christmas Riddle: Why is Santa so good at karate?",
      "a": "Because he has a black belt!",
      "choices": [
        "Because he has a black belt!",
        "Because he was feeling crummy!",
        "All (or Men)",
        "A MrBeast Feastables bar"
      ]
    },
    {
      "q": "Christmas Riddle: What do you call an elf who sings?",
      "a": "A wrapper (or Elvis)!",
      "choices": [
        "A wrapper (or Elvis)!",
        "Wrap music!",
        "Orna-mints!",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "Christmas Riddle: What is a Christmas tree’s favorite candy?",
      "a": "Orna-mints!",
      "choices": [
        "Orna-mints!",
        "A wreath",
        "Black Friday",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "Christmas Riddle: Why did the gingerbread man go to the doctor?",
      "a": "Because he was feeling crummy!",
      "choices": [
        "Because he was feeling crummy!",
        "All (or Men)",
        "Water",
        "A Squidward clarinet solo"
      ]
    },
    {
      "q": "What bright red-and-white striped pole marks the center of Santa’s village in cartoons?",
      "a": "The North Pole!",
      "choices": [
        "The North Pole!",
        "A string of tinsel",
        "A poinsettia",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What cozy spot in a house is where stockings are hung and Santa arrives?",
      "a": "The fireplace",
      "choices": [
        "The fireplace",
        "The Arctic Circle",
        "Chicago, Illinois",
        "Tatooine in Star Wars"
      ]
    },
    {
      "q": "What festive string of tiny glowing bulbs is wrapped around trees and rooflines?",
      "a": "Christmas lights (string lights)",
      "choices": [
        "Christmas lights (string lights)",
        "New Year’s Eve",
        "A candy cane",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "What round, shiny holiday bells are named after the vehicle Santa rides in?",
      "a": "Sleigh bells",
      "choices": [
        "Sleigh bells",
        "January (January 5th / 6th)!",
        "A string of tinsel",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "What winter holiday celebrated for 8 nights uses a nine-branched candelabrum called a menorah?",
      "a": "Hanukkah",
      "choices": [
        "Hanukkah",
        "All (or Men)",
        "Water",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What seven-day cultural holiday starting December 26th celebrates African heritage with a kinara?",
      "a": "Kwanzaa",
      "choices": [
        "Kwanzaa",
        "A nutcracker soldier",
        "A golden ornament",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What is the spinning four-sided top played with during Hanukkah called?",
      "a": "A dreidel",
      "choices": [
        "A dreidel",
        "The Polar Express",
        "A snow globe",
        "A glowing LEGO brick you accidentally step on"
      ]
    },
    {
      "q": "What is the famous saying \"Peace on Earth, Goodwill to...\"?",
      "a": "All (or Men)",
      "choices": [
        "All (or Men)",
        "Hanukkah",
        "A tree skirt",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What musical toy has a crank you turn to hear a holiday tune while a figurine pops out?",
      "a": "A jack-in-the-box (or music box)",
      "choices": [
        "A jack-in-the-box (or music box)",
        "Tree sap (pine resin)",
        "A red stocking",
        "A Spider-Man web shooter"
      ]
    },
    {
      "q": "What wooden winter toy glides on two runners and has been a classic Christmas gift for over 100 years?",
      "a": "A sled (like a Flexible Flyer)",
      "choices": [
        "A sled (like a Flexible Flyer)",
        "A jack-in-the-box (or music box)",
        "A Christmas card",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What classic toy train set is often built on a circular track right around the bottom of a Christmas tree?",
      "a": "A model train set",
      "choices": [
        "A model train set",
        "Sleigh bells",
        "New Year’s Eve",
        "A lightsaber from Star Wars"
      ]
    },
    {
      "q": "What fabric circle goes around the base of a Christmas tree to catch falling pine needles?",
      "a": "A tree skirt",
      "choices": [
        "A tree skirt",
        "A wreath",
        "Black Friday",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "What tiny metal hooks are used to hang ornaments on a Christmas tree?",
      "a": "Ornament hooks",
      "choices": [
        "Ornament hooks",
        "A silver sleigh bell",
        "A star tree topper",
        "A Nintendo Switch with 1% battery"
      ]
    },
    {
      "q": "What sticky, sweet-smelling sap comes out of real pine Christmas trees?",
      "a": "Tree sap (pine resin)",
      "choices": [
        "Tree sap (pine resin)",
        "A wooden sled",
        "Elves",
        "A Minion’s pair of goggles"
      ]
    },
    {
      "q": "What do you put in the stand of a real Christmas tree every day to keep it fresh and green?",
      "a": "Water",
      "choices": [
        "Water",
        "Orna-mints!",
        "A dreidel",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What holiday greeting card is mailed to friends and family in December?",
      "a": "A Christmas card",
      "choices": [
        "A Christmas card",
        "Tree sap (pine resin)",
        "A red stocking",
        "A Minecraft Enchanted Golden Apple"
      ]
    },
    {
      "q": "What is the name of the famous red-suited toy soldier that cracks walnuts in its mouth?",
      "a": "A Nutcracker",
      "choices": [
        "A Nutcracker",
        "The Sugar Plum Fairy",
        "Tiny Tim",
        "Patrick Star"
      ]
    },
    {
      "q": "What magical North Pole vehicle runs on tracks and takes kids to see Santa?",
      "a": "The Polar Express",
      "choices": [
        "The Polar Express",
        "A golden ornament",
        "Tinsel",
        "A SpongeBob bubble wand"
      ]
    },
    {
      "q": "What do we call the night of December 31st, just six days after Christmas?",
      "a": "New Year’s Eve",
      "choices": [
        "New Year’s Eve",
        "A red stocking",
        "A pair of mittens",
        "A Roblox gift card with 0 Robux"
      ]
    },
    {
      "q": "If you count down the \"12 Days of Christmas\" starting on December 25th, what month do they end in?",
      "a": "January (January 5th / 6th)!",
      "choices": [
        "January (January 5th / 6th)!",
        "New Year’s Eve",
        "A candy cane",
        "A Roblox gift card with 0 Robux"
      ]
    }
  ]
};
