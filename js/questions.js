/**
 * 5th Grade Christmas Pop Culture Trivia — 9 Categories & 500 Challenging Multiple-Choice Questions
 *
 * - 8 Pop Culture categories (50 questions each = 400)
 * - The 1900s throwback category (100 prominent 1900s questions)
 * Every question has 4 genuinely plausible, context-matched choices (1 correct + 3 realistic distractors).
 */

export const DEFAULT_CATEGORIES = [
  {
    "id": "christmas",
    "name": "Christmas Pop Culture",
    "shortName": "Christmas",
    "icon": "🎄",
    "color": "#B91C1C",
    "textColor": "#FFFDF7"
  },
  {
    "id": "videogames",
    "name": "Video Games",
    "shortName": "Video Games",
    "icon": "🎮",
    "color": "#166534",
    "textColor": "#FFFDF7"
  },
  {
    "id": "movies",
    "name": "Movies & Animation",
    "shortName": "Movies",
    "icon": "🎬",
    "color": "#B45309",
    "textColor": "#FFFDF7"
  },
  {
    "id": "music",
    "name": "Pop Music & Hits",
    "shortName": "Pop Music",
    "icon": "🎵",
    "color": "#1D4ED8",
    "textColor": "#FFFDF7"
  },
  {
    "id": "tv",
    "name": "TV & Cartoons",
    "shortName": "TV Shows",
    "icon": "📺",
    "color": "#9F1239",
    "textColor": "#FFFDF7"
  },
  {
    "id": "superheroes",
    "name": "Superheroes & Sci-Fi",
    "shortName": "Heroes",
    "icon": "🦸",
    "color": "#0F766E",
    "textColor": "#FFFDF7"
  },
  {
    "id": "food",
    "name": "Food, Snacks & Brands",
    "shortName": "Snacks & Food",
    "icon": "🍕",
    "color": "#C2410C",
    "textColor": "#FFFDF7"
  },
  {
    "id": "trends",
    "name": "Sports, YouTube & Trends",
    "shortName": "Trends",
    "icon": "🏆",
    "color": "#15803D",
    "textColor": "#FFFDF7"
  },
  {
    "id": "1900s",
    "name": "The 1900s",
    "shortName": "1900s",
    "icon": "📼",
    "color": "#3F2E21",
    "textColor": "#F5D67B",
    "weight": 0.45
  }
];

export const QUESTION_BANK = {
  "christmas": [
    {
      "q": "In the movie Elf, what are the four main food groups that Buddy says elves stick to?",
      "a": "Candy, candy canes, candy corns, and syrup",
      "choices": [
        "Candy, candy canes, candy corns, and syrup",
        "Cookies, cocoa, marshmallows, and gingerbread",
        "Fudge, peppermint, hot chocolate, and frosting",
        "Sugar plums, gumdrops, chocolate chips, and whipped cream"
      ]
    },
    {
      "q": "In Elf, what is the name of the famous New York City department store where Buddy gets a job and decorates overnight?",
      "a": "Gimbels",
      "choices": [
        "Gimbels",
        "Macy's",
        "Bloomingdale's",
        "Saks Fifth Avenue"
      ]
    },
    {
      "q": "In the first Home Alone movie, what city is the McCallister family flying to when they accidentally leave Kevin behind?",
      "a": "Paris",
      "choices": [
        "Paris",
        "London",
        "Miami",
        "Rome"
      ]
    },
    {
      "q": "In Home Alone 2: Lost in New York, what is the name of the toy store that Harry and Marv plan to rob on Christmas Eve?",
      "a": "Duncan's Toy Chest",
      "choices": [
        "Duncan's Toy Chest",
        "FAO Schwarz",
        "Murphy's Magic Toys",
        "Kessler's Toy Emporium"
      ]
    },
    {
      "q": "How many sizes does the Grinch's heart grow at the end of How the Grinch Stole Christmas?",
      "a": "Three sizes",
      "choices": [
        "Three sizes",
        "Two sizes",
        "Five sizes",
        "Four sizes"
      ]
    },
    {
      "q": "In How the Grinch Stole Christmas, what is the name of the snowy mountain just north of Whoville where the Grinch lives?",
      "a": "Mount Crumpit",
      "choices": [
        "Mount Crumpit",
        "Mount Whoville",
        "Mount Frostbite",
        "Mount Snowcap"
      ]
    },
    {
      "q": "In The Polar Express, what word does the Conductor punch into the Hero Boy's golden ticket at the end of the journey?",
      "a": "BELIEVE",
      "choices": [
        "BELIEVE",
        "MAGIC",
        "LEAD",
        "TRUST"
      ]
    },
    {
      "q": "In The Polar Express, what is the \"First Gift of Christmas\" that the Hero Boy asks Santa Claus for?",
      "a": "A silver bell from Santa's sleigh",
      "choices": [
        "A silver bell from Santa's sleigh",
        "A golden train whistle",
        "A wooden toy locomotive",
        "A snow globe of the North Pole"
      ]
    },
    {
      "q": "In the animated movie Klaus, what is Jesper's job when he is sent to the frozen island town of Smeerensburg?",
      "a": "A postman",
      "choices": [
        "A postman",
        "A carpenter",
        "A schoolteacher",
        "A toymaker"
      ]
    },
    {
      "q": "In The Santa Clause, what is the name of the head elf who gives Scott Calvin a magical snow globe and explains the rules of being Santa?",
      "a": "Bernard",
      "choices": [
        "Bernard",
        "Curtis",
        "Hermey",
        "Noel"
      ]
    },
    {
      "q": "In The Nightmare Before Christmas, what is the name of Jack Skellington's loyal ghost dog with a glowing pumpkin nose?",
      "a": "Zero",
      "choices": [
        "Zero",
        "Bones",
        "Shadow",
        "Phantom"
      ]
    },
    {
      "q": "In the classic 1964 Rudolph the Red-Nosed Reindeer TV special, what job does Hermey the elf dream of having instead of making toys?",
      "a": "A dentist",
      "choices": [
        "A dentist",
        "A baker",
        "A sleigh pilot",
        "A doctor"
      ]
    },
    {
      "q": "In the 1964 Rudolph the Red-Nosed Reindeer special, what is the name of the prospector who searches for silver and gold?",
      "a": "Yukon Cornelius",
      "choices": [
        "Yukon Cornelius",
        "Klondike Pete",
        "Grizzly Gus",
        "Alaska Jack"
      ]
    },
    {
      "q": "In the 1969 Frosty the Snowman TV special, who is the bumbling magician who originally owned Frosty's magic silk hat?",
      "a": "Professor Hinkle",
      "choices": [
        "Professor Hinkle",
        "Professor Sprout",
        "The Great Humbug",
        "Professor Marvel"
      ]
    },
    {
      "q": "In A Charlie Brown Christmas, what item does Linus wrap around the base of Charlie Brown's tiny tree to help it stand up?",
      "a": "His blue security blanket",
      "choices": [
        "His blue security blanket",
        "His red winter scarf",
        "Snoopy's dog leash",
        "A shiny red Christmas ribbon"
      ]
    },
    {
      "q": "In A Charlie Brown Christmas, what job does Lucy assign to Charlie Brown for the school Christmas play?",
      "a": "Director",
      "choices": [
        "Director",
        "Innkeeper",
        "Piano player",
        "Stage manager"
      ]
    },
    {
      "q": "In The Muppet Christmas Carol, which Muppet plays Bob Cratchit, the hardworking clerk for Ebenezer Scrooge?",
      "a": "Kermit the Frog",
      "choices": [
        "Kermit the Frog",
        "Fozzie Bear",
        "Gonzo",
        "Rowlf the Dog"
      ]
    },
    {
      "q": "Which pop superstar wrote and recorded the 1994 holiday mega-hit \"All I Want for Christmas Is You\"?",
      "a": "Mariah Carey",
      "choices": [
        "Mariah Carey",
        "Whitney Houston",
        "Celine Dion",
        "Madonna"
      ]
    },
    {
      "q": "In Brenda Lee's classic song \"Rockin' Around the Christmas Tree,\" what holiday dessert do the singers say they will have later?",
      "a": "Pumpkin pie",
      "choices": [
        "Pumpkin pie",
        "Apple crisp",
        "Figgy pudding",
        "Pecan pie"
      ]
    },
    {
      "q": "Which 1980s pop duo released the famous holiday hit song \"Last Christmas\"?",
      "a": "Wham!",
      "choices": [
        "Wham!",
        "Hall & Oates",
        "Tears for Fears",
        "Eurythmics"
      ]
    },
    {
      "q": "In \"The Chipmunk Song (Christmas Don't Be Late),\" what gift does Alvin specifically ask for?",
      "a": "A hula hoop",
      "choices": [
        "A hula hoop",
        "A red bicycle",
        "A toy train",
        "A wooden sled"
      ]
    },
    {
      "q": "In the song \"The Twelve Days of Christmas,\" what gift is given on the eighth day?",
      "a": "Eight maids a-milking",
      "choices": [
        "Eight maids a-milking",
        "Eight swans a-swimming",
        "Eight ladies dancing",
        "Eight lords a-leaping"
      ]
    },
    {
      "q": "In A Christmas Story, what specific Christmas gift does Ralphie desperately want despite everyone warning him he will shoot his eye out?",
      "a": "A Red Ryder BB gun",
      "choices": [
        "A Red Ryder BB gun",
        "A Daisy slingshot",
        "A Little Orphan Annie decoder ring",
        "A Lionel electric train set"
      ]
    },
    {
      "q": "In the animated movie Arthur Christmas, what is the name of the massive, high-tech, mile-wide sleigh used by Santa's family?",
      "a": "The S-1",
      "choices": [
        "The S-1",
        "The North Star Express",
        "The Turbo Sleigh 3000",
        "The Polar Command"
      ]
    },
    {
      "q": "In the SpongeBob SquarePants holiday special \"Christmas Who?,\" who teaches Bikini Bottom about Christmas for the very first time?",
      "a": "Sandy Cheeks",
      "choices": [
        "Sandy Cheeks",
        "Patrick Star",
        "Mr. Krabs",
        "Squidward Tentacles"
      ]
    },
    {
      "q": "In the movie Elf, what is the name of the human woman Buddy falls in love with at Gimbels?",
      "a": "Jovie",
      "choices": [
        "Emily",
        "Jovie",
        "Susan",
        "Deb"
      ]
    },
    {
      "q": "In Home Alone, what is the name of the fictional black-and-white gangster movie Kevin plays to scare away the burglars and the pizza delivery driver?",
      "a": "Angels with Filthy Souls",
      "choices": [
        "Angels with Filthy Souls",
        "Shadows of Chicago",
        "The Big Heist",
        "Gangsters of New York"
      ]
    },
    {
      "q": "In Home Alone 2: Lost in New York, which famous New York City hotel does Kevin check into using his dad's credit card?",
      "a": "The Plaza Hotel",
      "choices": [
        "The Waldorf Astoria",
        "The Ritz-Carlton",
        "The Plaza Hotel",
        "The Empire Hotel"
      ]
    },
    {
      "q": "In How the Grinch Stole Christmas, what is the name of the Grinch's loyal dog whom he disguises as a reindeer?",
      "a": "Max",
      "choices": [
        "Toby",
        "Buster",
        "Scout",
        "Max"
      ]
    },
    {
      "q": "In The Polar Express, what warm beverage do the singing chefs and waiters serve to the children on the train?",
      "a": "Hot chocolate",
      "choices": [
        "Apple cider",
        "Hot chocolate",
        "Eggnog",
        "Peppermint tea"
      ]
    },
    {
      "q": "In The Santa Clause, what is the name of Scott Calvin's young son who believes his dad really is Santa Claus?",
      "a": "Charlie",
      "choices": [
        "Charlie",
        "Tommy",
        "Billy",
        "Danny"
      ]
    },
    {
      "q": "In The Nightmare Before Christmas, what is the name of the ragdoll who secretly loves Jack Skellington and tries to warn him about his Christmas plan?",
      "a": "Sally",
      "choices": [
        "Wendy",
        "Molly",
        "Sally",
        "Lucy"
      ]
    },
    {
      "q": "In the 1964 Rudolph the Red-Nosed Reindeer TV special, what is the name of the winged lion who rules the Island of Misfit Toys?",
      "a": "King Moonracer",
      "choices": [
        "King Starlight",
        "King Moonracer",
        "King Snowmane",
        "King Frostpaw"
      ]
    },
    {
      "q": "In the 1969 Frosty the Snowman TV special, what are Frosty's very first words after the magic hat brings him to life?",
      "a": "Happy Birthday!",
      "choices": [
        "Merry Christmas!",
        "Hello there!",
        "Let's play!",
        "Happy Birthday!"
      ]
    },
    {
      "q": "In A Christmas Story, what unusual prize does Ralphie's dad win in a newspaper contest and proudly display in the front window?",
      "a": "A lamp shaped like a leg",
      "choices": [
        "A lamp shaped like a leg",
        "A giant neon bowling pin",
        "A silver trophy fish",
        "A musical cuckoo clock"
      ]
    },
    {
      "q": "In The Muppet Christmas Carol, which Muppet plays the narrator, Charles Dickens?",
      "a": "Gonzo",
      "choices": [
        "Fozzie Bear",
        "Gonzo",
        "Rowlf the Dog",
        "Scooter"
      ]
    },
    {
      "q": "In the animated movie Rise of the Guardians, what is Santa Claus's nickname among the Guardians?",
      "a": "North",
      "choices": [
        "Nick",
        "Claus",
        "North",
        "Kringle"
      ]
    },
    {
      "q": "In the animated movie Klaus, what is the name of the schoolteacher in Smeerensburg who helps Jesper and Klaus?",
      "a": "Alva",
      "choices": [
        "Ingrid",
        "Freya",
        "Astrid",
        "Alva"
      ]
    },
    {
      "q": "In the 2000 live-action How the Grinch Stole Christmas movie, which comedy actor plays the Grinch?",
      "a": "Jim Carrey",
      "choices": [
        "Jim Carrey",
        "Will Ferrell",
        "Mike Myers",
        "Robin Williams"
      ]
    },
    {
      "q": "In the first Home Alone movie, what is the nickname Harry and Marv give themselves as a burglary duo?",
      "a": "The Wet Bandits",
      "choices": [
        "The Sticky Bandits",
        "The Wet Bandits",
        "The Night Raiders",
        "The Holiday Crooks"
      ]
    },
    {
      "q": "In the song \"The Twelve Days of Christmas,\" what gift is given on the fifth day?",
      "a": "Five golden rings",
      "choices": [
        "Five silver bells",
        "Five calling birds",
        "Five golden rings",
        "Five French hens"
      ]
    },
    {
      "q": "In the holiday song \"Frosty the Snowman,\" what is Frosty's nose made out of?",
      "a": "A button",
      "choices": [
        "A carrot",
        "A pinecone",
        "A lump of coal",
        "A button"
      ]
    },
    {
      "q": "In the song \"Rudolph the Red-Nosed Reindeer,\" how many other reindeer are named in the lyrics before Rudolph?",
      "a": "Eight",
      "choices": [
        "Eight",
        "Six",
        "Nine",
        "Ten"
      ]
    },
    {
      "q": "In the classic 1947 movie Miracle on 34th Street, what is the name of the New York department store where Kris Kringle works as Santa?",
      "a": "Macy's",
      "choices": [
        "Gimbels",
        "Macy's",
        "Bloomingdale's",
        "Sears"
      ]
    },
    {
      "q": "In the 2018 Netflix movie The Christmas Chronicles, which actor plays Santa Claus?",
      "a": "Kurt Russell",
      "choices": [
        "Tim Allen",
        "Tom Hanks",
        "Kurt Russell",
        "Mel Gibson"
      ]
    },
    {
      "q": "In A Charlie Brown Christmas, what musical instrument does Schroeder play while the Peanuts gang dances on stage?",
      "a": "A toy piano",
      "choices": [
        "A trumpet",
        "An accordion",
        "A xylophone",
        "A toy piano"
      ]
    },
    {
      "q": "In the classic poem \"'Twas the Night Before Christmas,\" what dances in the children's heads while they are nestled snug in their beds?",
      "a": "Sugar-plums",
      "choices": [
        "Sugar-plums",
        "Candy canes",
        "Gingerbread men",
        "Snowflakes"
      ]
    },
    {
      "q": "In The Nutcracker ballet, what is the name of the villain who battles the Nutcracker and his toy soldiers?",
      "a": "The Mouse King",
      "choices": [
        "The Rat Prince",
        "The Mouse King",
        "The Shadow Knight",
        "The Ice Baron"
      ]
    },
    {
      "q": "In the holiday song \"Jingle Bell Rock,\" where does the singer say they are dancing and prancing?",
      "a": "In Jingle Bell Square",
      "choices": [
        "Around the town hall",
        "Down Candy Cane Lane",
        "In Jingle Bell Square",
        "Under the mistletoe"
      ]
    },
    {
      "q": "In the 2018 animated movie The Grinch, which actor provides the voice of the Grinch?",
      "a": "Benedict Cumberbatch",
      "choices": [
        "Steve Carell",
        "Jack Black",
        "Chris Pratt",
        "Benedict Cumberbatch"
      ]
    }
  ],
  "videogames": [
    {
      "q": "In Minecraft, which dark-colored block is required to build the frame of a Nether Portal?",
      "a": "Obsidian",
      "choices": [
        "Obsidian",
        "Bedrock",
        "Deepslate",
        "Blackstone"
      ]
    },
    {
      "q": "In Minecraft, which explosive green mob was accidentally created when the developer mixed up the height and length of a pig?",
      "a": "Creeper",
      "choices": [
        "Creeper",
        "Slime",
        "Zombie",
        "Drowned"
      ]
    },
    {
      "q": "In Minecraft, what item do you throw into the air to locate a Stronghold and activate the End Portal?",
      "a": "Eye of Ender",
      "choices": [
        "Eye of Ender",
        "Ender Pearl",
        "Nether Star",
        "Blaze Rod"
      ]
    },
    {
      "q": "What is the name of the virtual currency used to buy avatar items and game passes in Roblox?",
      "a": "Robux",
      "choices": [
        "Robux",
        "V-Bucks",
        "Minecoins",
        "PokéCoins"
      ]
    },
    {
      "q": "In Roblox, what does the popular game genre abbreviation \"Obby\" stand for?",
      "a": "Obstacle course",
      "choices": [
        "Obstacle course",
        "Object builder",
        "Open battle",
        "Online lobby"
      ]
    },
    {
      "q": "In Fortnite Battle Royale, what flying vehicle carries all 100 players over the island at the start of a match?",
      "a": "The Battle Bus",
      "choices": [
        "The Battle Bus",
        "The Storm Chopper",
        "The Victory Jet",
        "The Drop Ship"
      ]
    },
    {
      "q": "In Fortnite, what colorful pinata creature can players find around the map to open for extra loot and materials?",
      "a": "Supply Llama",
      "choices": [
        "Supply Llama",
        "Loot Alpaca",
        "Treasure Donkey",
        "Prize Pony"
      ]
    },
    {
      "q": "In the Super Mario series, what is the name of the green dinosaur who can swallow enemies with his long tongue and turn them into eggs?",
      "a": "Yoshi",
      "choices": [
        "Yoshi",
        "Bowser Jr.",
        "Koopa Troopa",
        "Birdo"
      ]
    },
    {
      "q": "What power-up transforms Mario into Fire Mario so he can throw bouncing fireballs at enemies?",
      "a": "Fire Flower",
      "choices": [
        "Fire Flower",
        "Super Star",
        "Super Leaf",
        "Super Mushroom"
      ]
    },
    {
      "q": "In Mario Kart, which dreaded item flies straight to the racer in first place and explodes on impact?",
      "a": "Spiny Shell (Blue Shell)",
      "choices": [
        "Spiny Shell (Blue Shell)",
        "Red Shell",
        "Bullet Bill",
        "Bob-omb"
      ]
    },
    {
      "q": "Which notoriously tricky, guardrail-free Mario Kart track is usually the final course of the Special Cup?",
      "a": "Rainbow Road",
      "choices": [
        "Rainbow Road",
        "Bowser's Castle",
        "Moo Moo Meadows",
        "Wario's Gold Mine"
      ]
    },
    {
      "q": "In Pokémon, what does Pikachu evolve into when you use a Thunder Stone on it?",
      "a": "Raichu",
      "choices": [
        "Raichu",
        "Pichu",
        "Jolteon",
        "Electabuzz"
      ]
    },
    {
      "q": "In the original Pokémon Red and Blue games, which three starter Pokémon can you choose from Professor Oak?",
      "a": "Bulbasaur, Charmander, and Squirtle",
      "choices": [
        "Bulbasaur, Charmander, and Squirtle",
        "Chikorita, Cyndaquil, and Totodile",
        "Treecko, Torchic, and Mudkip",
        "Turtwig, Chimchar, and Piplup"
      ]
    },
    {
      "q": "In the Sonic the Hedgehog games, what shiny objects protect Sonic from losing a life when he gets hit by an enemy or spike?",
      "a": "Gold Rings",
      "choices": [
        "Gold Rings",
        "Chaos Emeralds",
        "Power Stars",
        "Silver Coins"
      ]
    },
    {
      "q": "What is the nickname of Sonic the Hedgehog's yellow two-tailed fox sidekick who can fly like a helicopter?",
      "a": "Tails",
      "choices": [
        "Tails",
        "Knuckles",
        "Shadow",
        "Silver"
      ]
    },
    {
      "q": "What is the signature ability of Nintendo's pink puffball hero, Kirby?",
      "a": "Inhaling enemies and copying their powers",
      "choices": [
        "Inhaling enemies and copying their powers",
        "Bouncing off walls like a pinball",
        "Turning invisible whenever he sneezes",
        "Stretching his arms to grab distant ledges"
      ]
    },
    {
      "q": "In Among Us, what secret passageways can Impostors jump into to travel quickly between rooms on the map?",
      "a": "Vents",
      "choices": [
        "Vents",
        "Teleporters",
        "Escape pods",
        "Airlocks"
      ]
    },
    {
      "q": "In The Legend of Zelda series, what is the name of the green-tunic-wearing hero you actually play as?",
      "a": "Link",
      "choices": [
        "Link",
        "Zelda",
        "Ganondorf",
        "Hyrule"
      ]
    },
    {
      "q": "In Super Smash Bros., how do you score a KO against an opponent?",
      "a": "Launch them past the blast zone off the edge of the stage",
      "choices": [
        "Launch them past the blast zone off the edge of the stage",
        "Drain their health bar all the way down to zero",
        "Pin them to the floor for a three-second count",
        "Break their shield three times in a single round"
      ]
    },
    {
      "q": "In Animal Crossing: New Horizons, who is the tanuki entrepreneur who runs Resident Services and charges you Bells for your house loan?",
      "a": "Tom Nook",
      "choices": [
        "Tom Nook",
        "Blathers",
        "K.K. Slider",
        "Isabelle"
      ]
    },
    {
      "q": "What real-world sport is Rocket League famously combined with using rocket-powered cars?",
      "a": "Soccer",
      "choices": [
        "Soccer",
        "Ice hockey",
        "Tennis",
        "Basketball"
      ]
    },
    {
      "q": "In Brawl Stars, what is the name of the classic 3-on-3 game mode where teams race to collect and hold 10 purple gems to win?",
      "a": "Gem Grab",
      "choices": [
        "Gem Grab",
        "Brawl Ball",
        "Showdown",
        "Heist"
      ]
    },
    {
      "q": "In Geometry Dash, what shape is your default character icon when you start jumping over spikes to the beat of the music?",
      "a": "A square cube",
      "choices": [
        "A square cube",
        "A glowing triangle",
        "A bouncing circle",
        "A spinning diamond"
      ]
    },
    {
      "q": "In the classic arcade game Pac-Man, what happens when Pac-Man eats one of the four big flashing Power Pellets?",
      "a": "The ghosts turn blue and Pac-Man can eat them",
      "choices": [
        "The ghosts turn blue and Pac-Man can eat them",
        "Pac-Man doubles in size and smashes through walls",
        "The ghosts freeze in place for ten seconds",
        "Pac-Man speeds up and becomes invincible to ghosts"
      ]
    },
    {
      "q": "In the arcade game Pac-Man, what are the famous nicknames of the four colorful ghosts who chase Pac-Man through the maze?",
      "a": "Blinky, Pinky, Inky, and Clyde",
      "choices": [
        "Blinky, Pinky, Inky, and Clyde",
        "Blinky, Winky, Stinky, and Clyde",
        "Zippy, Bouncy, Sneaky, and Grumpy",
        "Blinky, Pinky, Sue, and Funky"
      ]
    },
    {
      "q": "In Minecraft, what is the name of the boss mob you must defeat in The End dimension to see the game's credits?",
      "a": "Ender Dragon",
      "choices": [
        "Ender Dragon",
        "Wither",
        "Warden",
        "Elder Guardian"
      ]
    },
    {
      "q": "In Minecraft, what rare block found deep in the Nether is smelted in a furnace to make Netherite Scrap?",
      "a": "Ancient Debris",
      "choices": [
        "Nether Quartz",
        "Ancient Debris",
        "Crying Obsidian",
        "Blackstone"
      ]
    },
    {
      "q": "In Minecraft, which friendly mob can you tame by feeding it raw cod or raw salmon?",
      "a": "Cat",
      "choices": [
        "Wolf",
        "Fox",
        "Cat",
        "Parrot"
      ]
    },
    {
      "q": "In Roblox, what is the name of the official free software used by creators to build and script their own games?",
      "a": "Roblox Studio",
      "choices": [
        "Roblox Maker",
        "Roblox Builder",
        "Roblox Engine",
        "Roblox Studio"
      ]
    },
    {
      "q": "In Fortnite Battle Royale, what is the name of the shrinking purple hazard that forces players closer together as a match goes on?",
      "a": "The Storm",
      "choices": [
        "The Storm",
        "The Fog",
        "The Rift",
        "The Ring"
      ]
    },
    {
      "q": "In Fortnite, what is the name of the in-game currency used to buy outfits, emotes, and the Battle Pass?",
      "a": "V-Bucks",
      "choices": [
        "FortCoins",
        "V-Bucks",
        "Battle Gems",
        "Star Credits"
      ]
    },
    {
      "q": "In the Super Mario series, what is the name of Bowser's mischievous son who rides in a Junior Clown Car?",
      "a": "Bowser Jr.",
      "choices": [
        "Koopa Kid",
        "Boom Boom",
        "Bowser Jr.",
        "Kamek"
      ]
    },
    {
      "q": "In Super Mario Odyssey, what is the name of Mario's hat-shaped ghost companion who lets him capture enemies and objects?",
      "a": "Cappy",
      "choices": [
        "Tiara",
        "Luma",
        "FLUDD",
        "Cappy"
      ]
    },
    {
      "q": "In Mario Kart, which item makes your kart temporarily invincible, faster, and glowing with rainbow colors?",
      "a": "Super Star",
      "choices": [
        "Super Star",
        "Golden Mushroom",
        "Bullet Bill",
        "Lightning Bolt"
      ]
    },
    {
      "q": "In Pokémon, what is the name of the legendary Poké Ball that can catch any wild Pokémon without ever failing?",
      "a": "Master Ball",
      "choices": [
        "Ultra Ball",
        "Master Ball",
        "Premier Ball",
        "Dusk Ball"
      ]
    },
    {
      "q": "In Pokémon, which Water-type Pokémon is famous for only knowing the move Splash at first before evolving into the powerful Gyarados?",
      "a": "Magikarp",
      "choices": [
        "Feebas",
        "Goldeen",
        "Magikarp",
        "Poliwag"
      ]
    },
    {
      "q": "In the Sonic the Hedgehog series, what is the name of the red echidna who guards the Master Emerald on Angel Island?",
      "a": "Knuckles",
      "choices": [
        "Shadow",
        "Silver",
        "Vector",
        "Knuckles"
      ]
    },
    {
      "q": "In Among Us, what is the name of the original spaceship map where players complete tasks in rooms like Electrical and MedBay?",
      "a": "The Skeld",
      "choices": [
        "The Skeld",
        "Polus",
        "MIRA HQ",
        "The Airship"
      ]
    },
    {
      "q": "In The Legend of Zelda series, what is the name of the golden relic made of three triangles representing Power, Wisdom, and Courage?",
      "a": "The Triforce",
      "choices": [
        "The Master Sword",
        "The Triforce",
        "The Hylian Crest",
        "The Ocarina"
      ]
    },
    {
      "q": "In Animal Crossing: New Horizons, what is the name of the owl who runs the island's museum?",
      "a": "Blathers",
      "choices": [
        "Brewster",
        "Orville",
        "Blathers",
        "Kapp'n"
      ]
    },
    {
      "q": "In Splatoon, what kind of sea creatures are the main playable characters called Inklings?",
      "a": "Squids",
      "choices": [
        "Octopuses",
        "Jellyfish",
        "Crabs",
        "Squids"
      ]
    },
    {
      "q": "In Stardew Valley, what is the name of the town where you move to restore your grandfather's old farm?",
      "a": "Pelican Town",
      "choices": [
        "Pelican Town",
        "Maple Village",
        "Harbor Creek",
        "Willowbrook"
      ]
    },
    {
      "q": "In Terraria, what is the name of the giant floating eyeball that is often the first boss players fight at night?",
      "a": "Eye of Cthulhu",
      "choices": [
        "King Slime",
        "Eye of Cthulhu",
        "Skeletron",
        "Brain of Cthulhu"
      ]
    },
    {
      "q": "In Subway Surfers, what is the name of the main skater character you start the game with?",
      "a": "Jake",
      "choices": [
        "Tricky",
        "Fresh",
        "Jake",
        "Spike"
      ]
    },
    {
      "q": "In Plants vs. Zombies, which plant produces the sun you need to plant more defenses in your yard?",
      "a": "Sunflower",
      "choices": [
        "Peashooter",
        "Wall-nut",
        "Marigold",
        "Sunflower"
      ]
    },
    {
      "q": "In Tetris, how many small squares make up every standard falling piece (Tetromino)?",
      "a": "Four",
      "choices": [
        "Four",
        "Three",
        "Five",
        "Six"
      ]
    },
    {
      "q": "In Undertale, what is the name of the pun-loving skeleton who wears a blue hoodie?",
      "a": "Sans",
      "choices": [
        "Papyrus",
        "Sans",
        "Toriel",
        "Undyne"
      ]
    },
    {
      "q": "In Fall Guys, what is the name of the prize you grab at the end of the final round to win a show?",
      "a": "A Crown",
      "choices": [
        "A Golden Bean",
        "A Trophy",
        "A Crown",
        "A Star Medal"
      ]
    },
    {
      "q": "In the classic 1981 arcade game Donkey Kong, what objects does Donkey Kong roll down the girders to stop Mario?",
      "a": "Barrels",
      "choices": [
        "Boulders",
        "Crates",
        "Tires",
        "Barrels"
      ]
    },
    {
      "q": "In Roblox, which popular pet-raising game lets players hatch eggs, trade pets, and decorate their own homes on Adoption Island?",
      "a": "Adopt Me!",
      "choices": [
        "Adopt Me!",
        "Pet Simulator X",
        "Brookhaven",
        "Bloxburg"
      ]
    }
  ],
  "movies": [
    {
      "q": "Which four brand-new emotions arrive at Headquarters in Pixar's \"Inside Out 2\"?",
      "a": "Anxiety, Envy, Ennui, and Embarrassment",
      "choices": [
        "Anxiety, Envy, Ennui, and Embarrassment",
        "Curiosity, Pride, Confusion, and Jealousy",
        "Bravery, Patience, Surprise, and Determination",
        "Nostalgia, Guilt, Excitement, and Boredom"
      ]
    },
    {
      "q": "In \"Inside Out,\" what is the name of Riley's cotton-candy imaginary friend who is part cat, part elephant, and part dolphin?",
      "a": "Bing Bong",
      "choices": [
        "Bing Bong",
        "Bongo",
        "Mr. Whiskers",
        "Ziggy"
      ]
    },
    {
      "q": "In \"Toy Story,\" what is the name of the arcade-style pizza restaurant where Buzz and Woody get trapped in a claw machine?",
      "a": "Pizza Planet",
      "choices": [
        "Pizza Planet",
        "Galaxy Slice",
        "Cosmic Crust",
        "Astro Pizza"
      ]
    },
    {
      "q": "In \"Finding Nemo,\" what exact address is written on the diver's goggles that Marlin and Dory must remember?",
      "a": "P. Sherman, 42 Wallaby Way, Sydney",
      "choices": [
        "P. Sherman, 42 Wallaby Way, Sydney",
        "Dr. Sherman, 24 Kangaroo Lane, Sydney",
        "P. Sherman, 88 Harbor Road, Sydney",
        "P. Sherman, 42 Koala Court, Sydney"
      ]
    },
    {
      "q": "In \"The Incredibles,\" what is Edna Mode's strict, famous rule when designing superhero suits?",
      "a": "No capes",
      "choices": [
        "No capes",
        "No shiny metallic boots",
        "No bright yellow masks",
        "No oversized utility belts"
      ]
    },
    {
      "q": "In Pixar's \"Coco,\" what is the name of the loyal dog who becomes a glowing spirit guide and joins Miguel in the Land of the Dead?",
      "a": "Dante",
      "choices": [
        "Dante",
        "Pepita",
        "Mateo",
        "Chico"
      ]
    },
    {
      "q": "In \"Ratatouille,\" what is the name of the strict food critic whose childhood memories are unlocked by Remy's ratatouille dish?",
      "a": "Anton Ego",
      "choices": [
        "Anton Ego",
        "Auguste Gusteau",
        "Chef Skinner",
        "Alfredo Linguini"
      ]
    },
    {
      "q": "In Disney's \"Frozen,\" what is the name of the royal kingdom where Elsa and Anna live?",
      "a": "Arendelle",
      "choices": [
        "Arendelle",
        "Corona",
        "Weselton",
        "DunBroch"
      ]
    },
    {
      "q": "In \"Moana,\" what magical object did the demigod Maui steal from the island goddess Te Fiti?",
      "a": "The Heart of Te Fiti",
      "choices": [
        "The Heart of Te Fiti",
        "The Shell of Motunui",
        "The Star of Lalotai",
        "The Pearl of the Ocean"
      ]
    },
    {
      "q": "In Disney's \"Encanto,\" which member of the Madrigal family is the only one who does not receive a magical gift?",
      "a": "Mirabel",
      "choices": [
        "Mirabel",
        "Isabela",
        "Luisa",
        "Dolores"
      ]
    },
    {
      "q": "In \"Zootopia,\" what species of animal runs the Department of Mammal Vehicles (DMV) at painfully slow speed?",
      "a": "Sloths",
      "choices": [
        "Sloths",
        "Tortoises",
        "Koalas",
        "Manatees"
      ]
    },
    {
      "q": "In \"Big Hero 6,\" what was the inflatable robot Baymax originally invented by Tadashi Hamada to be?",
      "a": "A personal healthcare companion",
      "choices": [
        "A personal healthcare companion",
        "A city search-and-rescue firefighter",
        "A competitive underground bot-fighter",
        "A household cleaning assistant"
      ]
    },
    {
      "q": "In \"Shrek,\" what food does Shrek compare ogres to when explaining to Donkey that ogres have layers?",
      "a": "Onions",
      "choices": [
        "Onions",
        "Parfaits",
        "Cakes",
        "Lasagna"
      ]
    },
    {
      "q": "In \"Kung Fu Panda,\" what legendary martial arts title does Master Oogway unexpectedly choose Po to hold?",
      "a": "The Dragon Warrior",
      "choices": [
        "The Dragon Warrior",
        "The Jade Master",
        "The Golden Lotus",
        "The Iron Tiger"
      ]
    },
    {
      "q": "In \"How to Train Your Dragon,\" what rare species of dragon is Toothless?",
      "a": "Night Fury",
      "choices": [
        "Night Fury",
        "Deadly Nadder",
        "Monstrous Nightmare",
        "Hideous Zippleback"
      ]
    },
    {
      "q": "In DreamWorks' \"The Bad Guys,\" which member of the crew is Mr. Wolf's best friend and an expert safe-cracker?",
      "a": "Mr. Snake",
      "choices": [
        "Mr. Snake",
        "Mr. Shark",
        "Mr. Piranha",
        "Ms. Tarantula"
      ]
    },
    {
      "q": "In DreamWorks' \"The Wild Robot,\" what kind of baby animal does the stranded robot Roz accidentally adopt and raise?",
      "a": "A gosling",
      "choices": [
        "A gosling",
        "A fox kit",
        "A baby opossum",
        "A bear cub"
      ]
    },
    {
      "q": "In \"Despicable Me,\" what giant object in space does Gru plan to shrink and steal in his ultimate heist?",
      "a": "The Moon",
      "choices": [
        "The Moon",
        "The International Space Station",
        "The planet Mars",
        "The rings of Saturn"
      ]
    },
    {
      "q": "In the \"Despicable Me\" and \"Minions\" movies, what fruit are the Minions most hilariously obsessed with?",
      "a": "Bananas",
      "choices": [
        "Bananas",
        "Pineapples",
        "Apples",
        "Mangoes"
      ]
    },
    {
      "q": "In \"The Super Mario Bros. Movie,\" which character is captured by Bowser and locked in a cage over the Dark Lands?",
      "a": "Luigi",
      "choices": [
        "Luigi",
        "Princess Peach",
        "Toad",
        "Donkey Kong"
      ]
    },
    {
      "q": "In \"Spider-Man: Into the Spider-Verse,\" which Brooklyn teenager gets bitten by a radioactive spider and becomes a new Spider-Man?",
      "a": "Miles Morales",
      "choices": [
        "Miles Morales",
        "Peter B. Parker",
        "Miguel O'Hara",
        "Ben Reilly"
      ]
    },
    {
      "q": "In \"Spider-Man: Into the Spider-Verse,\" what is the cartoon pig version of Spider-Man named?",
      "a": "Spider-Ham",
      "choices": [
        "Spider-Ham",
        "Spider-Pig",
        "Porker-Man",
        "Spider-Boar"
      ]
    },
    {
      "q": "In \"The LEGO Movie,\" what is the super-catchy song that plays nonstop in Bricksburg?",
      "a": "\"Everything Is Awesome\"",
      "choices": [
        "\"Everything Is Awesome\"",
        "\"Build It Up Together\"",
        "\"Master Builder Blues\"",
        "\"Brick by Brick\""
      ]
    },
    {
      "q": "In \"The LEGO Movie,\" what everyday real-world object is the terrifying superweapon Lord Business calls \"The Kragle\"?",
      "a": "A tube of Krazy Glue",
      "choices": [
        "A tube of Krazy Glue",
        "A roll of duct tape",
        "A bottle of nail polish remover",
        "A jar of rubber cement"
      ]
    },
    {
      "q": "In the original \"Toy Story,\" what name is written in black marker on the bottom of Woody's boot?",
      "a": "ANDY",
      "choices": [
        "ANDY",
        "BONNIE",
        "SID",
        "MOLLY"
      ]
    },
    {
      "q": "In Pixar's \"WALL-E,\" what is the name of the sleek white probe robot sent to Earth to search for signs of plant life?",
      "a": "EVE",
      "choices": [
        "AUTO",
        "EVE",
        "MO",
        "BURN-E"
      ]
    },
    {
      "q": "In Pixar's \"Up,\" what is the name of the famous South American waterfall where Carl Fredricksen wants to land his flying house?",
      "a": "Paradise Falls",
      "choices": [
        "Angel Falls",
        "Emerald Falls",
        "Paradise Falls",
        "Golden Falls"
      ]
    },
    {
      "q": "In \"Monsters, Inc.,\" what is the real name of the tall, furry blue monster everyone calls Sulley?",
      "a": "James P. Sullivan",
      "choices": [
        "James P. Sullivan",
        "Henry J. Waternoose",
        "Michael P. Sullivan",
        "Randall B. Sullivan"
      ]
    },
    {
      "q": "In Pixar's \"Cars,\" what is the name of the quiet Route 66 town where Lightning McQueen gets stuck and has to repave the road?",
      "a": "Radiator Springs",
      "choices": [
        "Carburetor County",
        "Radiator Springs",
        "Piston Peak",
        "Rusty Creek"
      ]
    },
    {
      "q": "In \"The Lion King,\" what is the name of the wise mandrill who holds baby Simba up on Pride Rock?",
      "a": "Rafiki",
      "choices": [
        "Zazu",
        "Rafiki",
        "Banzai",
        "Pumbaa"
      ]
    },
    {
      "q": "In Disney's \"Mulan,\" what is the name of the tiny, fast-talking red dragon who tries to help Mulan become a war hero?",
      "a": "Mushu",
      "choices": [
        "Cri-Kee",
        "Khan",
        "Mushu",
        "Yao"
      ]
    },
    {
      "q": "In Disney's \"Tangled,\" what is the name of Rapunzel's loyal green chameleon?",
      "a": "Pascal",
      "choices": [
        "Maximus",
        "Pascal",
        "Sebastian",
        "Meeko"
      ]
    },
    {
      "q": "In \"Finding Dory,\" what kind of sea creature is Hank, the grumpy escape artist who helps Dory navigate the Marine Life Institute?",
      "a": "A seven-armed octopus",
      "choices": [
        "A beluga whale",
        "A giant squid",
        "A seven-armed octopus",
        "A sea lion"
      ]
    },
    {
      "q": "In Pixar's \"Soul,\" what musical instrument does middle-school band teacher Joe Gardner play?",
      "a": "Piano",
      "choices": [
        "Trumpet",
        "Saxophone",
        "Piano",
        "Double bass"
      ]
    },
    {
      "q": "In Pixar's \"Turning Red,\" what giant animal does 13-year-old Mei Lee transform into whenever she gets too excited or stressed?",
      "a": "A red panda",
      "choices": [
        "A red fox",
        "A red panda",
        "A Siberian tiger",
        "A grizzly bear"
      ]
    },
    {
      "q": "In Pixar's \"Luca,\" what happens to Luca and Alberto whenever they step out of the ocean and dry off on land?",
      "a": "They transform from sea monsters into human boys",
      "choices": [
        "They lose the ability to speak",
        "They transform from sea monsters into human boys",
        "They turn invisible in sunlight",
        "They grow wings so they can fly"
      ]
    },
    {
      "q": "In \"Elemental,\" what two elements do the main characters Ember Lumen and Wade Ripple represent?",
      "a": "Fire and Water",
      "choices": [
        "Fire and Earth",
        "Air and Water",
        "Fire and Water",
        "Earth and Air"
      ]
    },
    {
      "q": "In \"The Mitchells vs. the Machines,\" what is the name of the evil artificial intelligence that launches a robot uprising?",
      "a": "PAL",
      "choices": [
        "HAL",
        "PAL",
        "ERIC",
        "DEBORAH"
      ]
    },
    {
      "q": "In \"Paddington,\" what is Paddington Bear's favorite sandwich filling that he always keeps under his red hat?",
      "a": "Marmalade",
      "choices": [
        "Peanut butter",
        "Honey",
        "Marmalade",
        "Strawberry jam"
      ]
    },
    {
      "q": "In \"Sonic the Hedgehog,\" what is the name of the small Montana town where Sonic hides out before teaming up with Sheriff Tom Wachowski?",
      "a": "Green Hills",
      "choices": [
        "Emerald Valley",
        "Green Hills",
        "Station Square",
        "Pine Ridge"
      ]
    },
    {
      "q": "In \"Harry Potter and the Sorcerer's Stone,\" what is the name of the three-headed dog guarding the trapdoor at Hogwarts?",
      "a": "Fluffy",
      "choices": [
        "Fang",
        "Norbert",
        "Fluffy",
        "Buckbeak"
      ]
    },
    {
      "q": "In \"Willy Wonka & the Chocolate Factory,\" how many Golden Tickets are hidden inside Wonka Bars around the world?",
      "a": "5",
      "choices": [
        "3",
        "5",
        "7",
        "10"
      ]
    },
    {
      "q": "In \"The Wizard of Oz,\" what color are the magical shoes Dorothy wears in the 1939 movie?",
      "a": "Ruby red",
      "choices": [
        "Silver",
        "Emerald green",
        "Ruby red",
        "Golden yellow"
      ]
    },
    {
      "q": "In \"Jurassic Park,\" what kind of prehistoric insect trapped in amber provides the dinosaur DNA?",
      "a": "A mosquito",
      "choices": [
        "A dragonfly",
        "A beetle",
        "A mosquito",
        "A wasp"
      ]
    },
    {
      "q": "In \"Star Wars,\" what is the name of the desert planet where Luke Skywalker grows up?",
      "a": "Tatooine",
      "choices": [
        "Naboo",
        "Endor",
        "Tatooine",
        "Hoth"
      ]
    },
    {
      "q": "In \"Home Alone,\" what European city does Kevin McCallister's family accidentally fly to without him?",
      "a": "Paris",
      "choices": [
        "London",
        "Rome",
        "Paris",
        "Madrid"
      ]
    },
    {
      "q": "In \"Jumanji,\" what kind of object is the magical Jumanji game in the original 1995 movie?",
      "a": "A wooden board game",
      "choices": [
        "A video game cartridge",
        "A wooden board game",
        "A deck of playing cards",
        "A pinball machine"
      ]
    },
    {
      "q": "In \"Coraline,\" what do the \"Other Mother\" and \"Other Father\" have in place of eyes?",
      "a": "Black buttons",
      "choices": [
        "Glass marbles",
        "Black buttons",
        "Silver coins",
        "Glowing gems"
      ]
    },
    {
      "q": "In \"Kubo and the Two Strings,\" what musical instrument does Kubo play to make origami paper magically fold and come to life?",
      "a": "A shamisen",
      "choices": [
        "A shamisen",
        "A violin",
        "A harp",
        "A ukulele"
      ]
    },
    {
      "q": "In \"The Nightmare Before Christmas,\" what is the name of the Pumpkin King of Halloween Town?",
      "a": "Jack Skellington",
      "choices": [
        "Oogie Boogie",
        "Jack Skellington",
        "Victor Van Dort",
        "Zero"
      ]
    }
  ],
  "music": [
    {
      "q": "What is the official nickname for Taylor Swift's devoted fanbase?",
      "a": "Swifties",
      "choices": [
        "Swifties",
        "Taylors",
        "Sparklers",
        "Swiftsters"
      ]
    },
    {
      "q": "What is the name of Taylor Swift's record-breaking concert tour that celebrates all of her different musical albums?",
      "a": "The Eras Tour",
      "choices": [
        "The Eras Tour",
        "The Folklore Tour",
        "The Midnight Sky Tour",
        "The Anthology Tour"
      ]
    },
    {
      "q": "Which Imagine Dragons hit song opens with the famous line \"First things first, I'ma say all the words inside my head\"?",
      "a": "\"Believer\"",
      "choices": [
        "\"Believer\"",
        "\"Thunder\"",
        "\"Radioactive\"",
        "\"Demons\""
      ]
    },
    {
      "q": "Which upbeat 2014 chart-topper did Mark Ronson release featuring Bruno Mars on lead vocals?",
      "a": "\"Uptown Funk\"",
      "choices": [
        "\"Uptown Funk\"",
        "\"24K Magic\"",
        "\"Locked Out of Heaven\"",
        "\"Treasure\""
      ]
    },
    {
      "q": "What was the title of Olivia Rodrigo's breakout #1 hit song about finally being able to drive?",
      "a": "\"drivers license\"",
      "choices": [
        "\"drivers license\"",
        "\"good 4 u\"",
        "\"vampire\"",
        "\"deja vu\""
      ]
    },
    {
      "q": "Which empowering Katy Perry hit song encourages listeners to let their colors burst across the sky?",
      "a": "\"Firework\"",
      "choices": [
        "\"Firework\"",
        "\"Roar\"",
        "\"Dark Horse\"",
        "\"Teenage Dream\""
      ]
    },
    {
      "q": "What country is the globally famous seven-member pop group BTS from?",
      "a": "South Korea",
      "choices": [
        "South Korea",
        "Japan",
        "Singapore",
        "Thailand"
      ]
    },
    {
      "q": "Which mathematical symbol is the title of Ed Sheeran's 2017 album that includes the megahit \"Shape of You\"?",
      "a": "Divide (÷)",
      "choices": [
        "Divide (÷)",
        "Multiply (×)",
        "Plus (+)",
        "Equals (=)"
      ]
    },
    {
      "q": "Who is Billie Eilish's older brother who co-writes and produces almost all of her hit songs?",
      "a": "Finneas",
      "choices": [
        "Finneas",
        "Jack Antonoff",
        "Charlie Puth",
        "Benny Blanco"
      ]
    },
    {
      "q": "Which cheerful Justin Timberlake song from the movie \"Trolls\" became a massive #1 dance hit?",
      "a": "\"Can't Stop the Feeling!\"",
      "choices": [
        "\"Can't Stop the Feeling!\"",
        "\"Mirrors\"",
        "\"Better Place\"",
        "\"Rock Your Body\""
      ]
    },
    {
      "q": "Which feel-good Pharrell Williams song from \"Despicable Me 2\" tells listeners to \"clap along if you feel like a room without a roof\"?",
      "a": "\"Happy\"",
      "choices": [
        "\"Happy\"",
        "\"Freedom\"",
        "\"Get Lucky\"",
        "\"Just a Cloud Away\""
      ]
    },
    {
      "q": "In Disney's \"Zootopia,\" Shakira voices the pop-star gazelle and sings which upbeat anthem?",
      "a": "\"Try Everything\"",
      "choices": [
        "\"Try Everything\"",
        "\"Waka Waka\"",
        "\"Whenever, Wherever\"",
        "\"Hips Don't Lie\""
      ]
    },
    {
      "q": "Which songwriter wrote \"We Don't Talk About Bruno\" and all the original songs for Disney's \"Encanto\"?",
      "a": "Lin-Manuel Miranda",
      "choices": [
        "Lin-Manuel Miranda",
        "Alan Menken",
        "Randy Newman",
        "Kristen Anderson-Lopez"
      ]
    },
    {
      "q": "Which Broadway star voices Elsa and sings the powerhouse hit \"Let It Go\" in Disney's \"Frozen\"?",
      "a": "Idina Menzel",
      "choices": [
        "Idina Menzel",
        "Kristen Bell",
        "Auli'i Cravalho",
        "Mandy Moore"
      ]
    },
    {
      "q": "Which actor and musician plays Bowser and performs the viral piano ballad \"Peaches\" in \"The Super Mario Bros. Movie\"?",
      "a": "Jack Black",
      "choices": [
        "Jack Black",
        "Chris Pratt",
        "Seth Rogen",
        "Charlie Day"
      ]
    },
    {
      "q": "What famous golden award is given each year for outstanding achievements in the music industry?",
      "a": "A Grammy Award",
      "choices": [
        "A Grammy Award",
        "An Oscar",
        "A Tony Award",
        "An Emmy Award"
      ]
    },
    {
      "q": "How many strings does a standard acoustic or electric guitar have?",
      "a": "6",
      "choices": [
        "6",
        "4",
        "8",
        "5"
      ]
    },
    {
      "q": "How many total keys (black and white combined) are on a full-size standard piano?",
      "a": "88",
      "choices": [
        "88",
        "64",
        "100",
        "76"
      ]
    },
    {
      "q": "In music, what does the Italian word \"tempo\" measure?",
      "a": "The speed of a song",
      "choices": [
        "The speed of a song",
        "The loudness of a song",
        "The number of instruments in a band",
        "The pitch of a note"
      ]
    },
    {
      "q": "What is it called when a group of singers performs music using only their voices and no instruments?",
      "a": "A cappella",
      "choices": [
        "A cappella",
        "Crescendo",
        "Staccato",
        "Falsetto"
      ]
    },
    {
      "q": "What is the official name of BTS's global fanbase?",
      "a": "ARMY",
      "choices": [
        "ARMY",
        "BLINK",
        "Beliebers",
        "Directioners"
      ]
    },
    {
      "q": "Which instrument family does the saxophone belong to, even though its body is made of brass?",
      "a": "Woodwinds",
      "choices": [
        "Woodwinds",
        "Brass",
        "Percussion",
        "Strings"
      ]
    },
    {
      "q": "What famous music chart ranks the top 100 most popular songs in the United States every week?",
      "a": "The Billboard Hot 100",
      "choices": [
        "The Billboard Hot 100",
        "The Grammy Top 50",
        "The American Melody Index",
        "The Rolling Stone Top 100"
      ]
    },
    {
      "q": "In a pop song, what is the catchy, repeated main section that everyone sings along to called?",
      "a": "The chorus",
      "choices": [
        "The chorus",
        "The verse",
        "The bridge",
        "The outro"
      ]
    },
    {
      "q": "Which Pixar movie features the Oscar-winning song \"Remember Me\"?",
      "a": "\"Coco\"",
      "choices": [
        "\"Coco\"",
        "\"Soul\"",
        "\"Luca\"",
        "\"Turning Red\""
      ]
    },
    {
      "q": "Which pop star released the 2024 hit song \"Espresso\"?",
      "a": "Sabrina Carpenter",
      "choices": [
        "Ariana Grande",
        "Sabrina Carpenter",
        "Dua Lipa",
        "Tate McRae"
      ]
    },
    {
      "q": "Which British singer-songwriter released the massive 2022 #1 hit \"As It Was\"?",
      "a": "Harry Styles",
      "choices": [
        "Shawn Mendes",
        "Harry Styles",
        "Ed Sheeran",
        "Niall Horan"
      ]
    },
    {
      "q": "Which pop superstar performed the 2023 Super Bowl Halftime Show on floating platforms while singing \"Umbrella\" and \"Diamonds\"?",
      "a": "Rihanna",
      "choices": [
        "Beyoncé",
        "Lady Gaga",
        "Rihanna",
        "Katy Perry"
      ]
    },
    {
      "q": "Which singer's 2020 hit \"Blinding Lights\" became the longest-charting song in Billboard Hot 100 history at the time?",
      "a": "The Weeknd",
      "choices": [
        "Bruno Mars",
        "The Weeknd",
        "Post Malone",
        "Justin Bieber"
      ]
    },
    {
      "q": "Which Disney movie features the hit song \"How Far I'll Go,\" sung by Auli'i Cravalho?",
      "a": "\"Moana\"",
      "choices": [
        "\"Frozen\"",
        "\"Encanto\"",
        "\"Moana\"",
        "\"Tangled\""
      ]
    },
    {
      "q": "Which four-member South Korean girl group is famous for hits like \"DDU-DU DDU-DU\" and \"How You Like That\"?",
      "a": "BLACKPINK",
      "choices": [
        "TWICE",
        "BLACKPINK",
        "NewJeans",
        "ITZY"
      ]
    },
    {
      "q": "Which legendary band from Liverpool, England, wrote \"Here Comes the Sun\" and \"Yellow Submarine\"?",
      "a": "The Beatles",
      "choices": [
        "The Rolling Stones",
        "Queen",
        "The Beatles",
        "Coldplay"
      ]
    },
    {
      "q": "Which rock band performed the stadium anthem \"We Will Rock You\" and \"Bohemian Rhapsody\"?",
      "a": "Queen",
      "choices": [
        "AC/DC",
        "Queen",
        "Journey",
        "Bon Jovi"
      ]
    },
    {
      "q": "Which pop singer released the 2019 hit \"bad guy\" and won five Grammy Awards at just 18 years old?",
      "a": "Billie Eilish",
      "choices": [
        "Olivia Rodrigo",
        "Lorde",
        "Billie Eilish",
        "Camila Cabello"
      ]
    },
    {
      "q": "Which artist teamed up with Billy Ray Cyrus on the record-breaking 2019 country-rap hit \"Old Town Road\"?",
      "a": "Lil Nas X",
      "choices": [
        "Post Malone",
        "Lil Nas X",
        "Travis Scott",
        "Drake"
      ]
    },
    {
      "q": "Which Taylor Swift album features the hit songs \"Shake It Off\" and \"Blank Space\"?",
      "a": "\"1989\"",
      "choices": [
        "\"Fearless\"",
        "\"Red\"",
        "\"1989\"",
        "\"Lover\""
      ]
    },
    {
      "q": "Which singer is known as the \"King of Pop\" and made the \"moonwalk\" dance famous?",
      "a": "Michael Jackson",
      "choices": [
        "Elvis Presley",
        "Prince",
        "Michael Jackson",
        "Stevie Wonder"
      ]
    },
    {
      "q": "In music notation, what does the Italian dynamic marking \"forte\" (f) tell a musician to do?",
      "a": "Play loudly",
      "choices": [
        "Play softly",
        "Play loudly",
        "Play very slowly",
        "Repeat the section"
      ]
    },
    {
      "q": "Which four instruments make up a standard classical string quartet?",
      "a": "Two violins, a viola, and a cello",
      "choices": [
        "A violin, a viola, a cello, and a double bass",
        "Two violins, a viola, and a cello",
        "Two violins, a cello, and a harp",
        "A violin, a guitar, a viola, and a cello"
      ]
    },
    {
      "q": "Which instrument is the largest and lowest-pitched member of the brass family?",
      "a": "The tuba",
      "choices": [
        "The trombone",
        "The French horn",
        "The tuba",
        "The baritone"
      ]
    },
    {
      "q": "How many lines are on a standard musical staff?",
      "a": "5",
      "choices": [
        "4",
        "5",
        "6",
        "7"
      ]
    },
    {
      "q": "Which famous composer wrote Symphony No. 9 (\"Ode to Joy\") even after he had become completely deaf?",
      "a": "Ludwig van Beethoven",
      "choices": [
        "Wolfgang Amadeus Mozart",
        "Johann Sebastian Bach",
        "Ludwig van Beethoven",
        "Frédéric Chopin"
      ]
    },
    {
      "q": "Which upbeat Dua Lipa song was featured on the soundtrack of the 2023 \"Barbie\" movie?",
      "a": "\"Dance the Night\"",
      "choices": [
        "\"Levitating\"",
        "\"Dance the Night\"",
        "\"Don't Start Now\"",
        "\"Physical\""
      ]
    },
    {
      "q": "Which country-pop singer released the 2024 hit \"A Bar Song (Tipsy)\"?",
      "a": "Shaboozey",
      "choices": [
        "Morgan Wallen",
        "Luke Combs",
        "Shaboozey",
        "Jelly Roll"
      ]
    },
    {
      "q": "Which pop-rock band is famous for the 2013 hit song \"Counting Stars\"?",
      "a": "OneRepublic",
      "choices": [
        "Maroon 5",
        "OneRepublic",
        "Imagine Dragons",
        "Coldplay"
      ]
    },
    {
      "q": "Which singing voice type is the highest among female singers?",
      "a": "Soprano",
      "choices": [
        "Alto",
        "Mezzo-soprano",
        "Soprano",
        "Tenor"
      ]
    },
    {
      "q": "What is the name of the wooden stick an orchestra conductor waves to keep musicians in time?",
      "a": "A baton",
      "choices": [
        "A wand",
        "A mallet",
        "A baton",
        "A bow"
      ]
    },
    {
      "q": "Which British singer released the global hit \"Hello\" and the album \"25\"?",
      "a": "Adele",
      "choices": [
        "Adele",
        "Sam Smith",
        "Ellie Goulding",
        "Jessie J"
      ]
    },
    {
      "q": "In \"The Lion King,\" which famous British singer-songwriter composed the music for \"Circle of Life\" and \"Can You Feel the Love Tonight\"?",
      "a": "Elton John",
      "choices": [
        "Paul McCartney",
        "Elton John",
        "Phil Collins",
        "Sting"
      ]
    },
    {
      "q": "What is the name of the small, four-stringed Hawaiian instrument that looks like a miniature guitar?",
      "a": "Ukulele",
      "choices": [
        "Mandolin",
        "Banjo",
        "Ukulele",
        "Sitar"
      ]
    }
  ],
  "tv": [
    {
      "q": "In \"SpongeBob SquarePants,\" what is the name of Plankton's rival restaurant across the street from the Krusty Krab?",
      "a": "The Chum Bucket",
      "choices": [
        "The Chum Bucket",
        "The Salty Spitoon",
        "Weenie Hut Jr's",
        "The Kelp Shake"
      ]
    },
    {
      "q": "What musical instrument does Squidward Tentacles love to play in \"SpongeBob SquarePants\"?",
      "a": "The clarinet",
      "choices": [
        "The clarinet",
        "The oboe",
        "The saxophone",
        "The flute"
      ]
    },
    {
      "q": "In the animated show \"Bluey,\" what breed of dog is Bluey and her family?",
      "a": "Blue Heeler",
      "choices": [
        "Blue Heeler",
        "Border Collie",
        "Australian Shepherd",
        "Australian Kelpie"
      ]
    },
    {
      "q": "What is the name of Bluey's younger sister in \"Bluey\"?",
      "a": "Bingo",
      "choices": [
        "Bingo",
        "Muffin",
        "Socks",
        "Chloe"
      ]
    },
    {
      "q": "In \"Phineas and Ferb,\" what is Perry the Platypus's secret agent codename?",
      "a": "Agent P",
      "choices": [
        "Agent P",
        "Agent O",
        "Agent D",
        "Agent M"
      ]
    },
    {
      "q": "What is the name of Dr. Doofenshmirtz's evil company in \"Phineas and Ferb\"?",
      "a": "Doofenshmirtz Evil Incorporated",
      "choices": [
        "Doofenshmirtz Evil Incorporated",
        "Doofenshmirtz Gadget Industries",
        "Tri-State Villain Enterprises",
        "Doofenshmirtz Inator Labs"
      ]
    },
    {
      "q": "In \"Gravity Falls,\" what is the name of the quirky tourist trap run by Grunkle Stan?",
      "a": "The Mystery Shack",
      "choices": [
        "The Mystery Shack",
        "The Oddity Cabin",
        "The Gravity Lodge",
        "The Curiosity Shop"
      ]
    },
    {
      "q": "What does the main villain Bill Cipher look like in \"Gravity Falls\"?",
      "a": "A yellow triangle with one eye",
      "choices": [
        "A yellow triangle with one eye",
        "A floating purple cube with three eyes",
        "A glowing green diamond with horns",
        "A glowing red pyramid with two eyes"
      ]
    },
    {
      "q": "In \"Avatar: The Last Airbender,\" what is the name of Aang's giant flying bison?",
      "a": "Appa",
      "choices": [
        "Appa",
        "Momo",
        "Naga",
        "Pabu"
      ]
    },
    {
      "q": "Which of the four elements was Aang born able to bend first in \"Avatar: The Last Airbender\"?",
      "a": "Air",
      "choices": [
        "Air",
        "Water",
        "Earth",
        "Fire"
      ]
    },
    {
      "q": "In the \"Pokémon\" animated series, what is the name of the town where Ash Ketchum begins his journey?",
      "a": "Pallet Town",
      "choices": [
        "Pallet Town",
        "Viridian City",
        "Cerulean City",
        "Pewter City"
      ]
    },
    {
      "q": "Which Pokémon is the talking member of Team Rocket who travels with Jessie and James?",
      "a": "Meowth",
      "choices": [
        "Meowth",
        "Wobbuffet",
        "Eevee",
        "Psyduck"
      ]
    },
    {
      "q": "In \"Teen Titans Go!,\" which member of the team can transform into any animal?",
      "a": "Beast Boy",
      "choices": [
        "Beast Boy",
        "Cyborg",
        "Raven",
        "Starfire"
      ]
    },
    {
      "q": "What shape is the Teen Titans' headquarters tower in \"Teen Titans Go!\"?",
      "a": "A giant letter T",
      "choices": [
        "A giant letter T",
        "A towering silver star",
        "A massive crescent moon",
        "A giant golden shield"
      ]
    },
    {
      "q": "In \"Adventure Time,\" what kind of magical creature is Finn's best friend Jake?",
      "a": "A stretchy yellow dog",
      "choices": [
        "A stretchy yellow dog",
        "A talking rainbow unicorn",
        "A flying green dragon",
        "A shapeshifting orange cat"
      ]
    },
    {
      "q": "In \"Miraculous: Tales of Ladybug & Cat Noir,\" what European city do the two heroes protect?",
      "a": "Paris",
      "choices": [
        "Paris",
        "London",
        "Rome",
        "Madrid"
      ]
    },
    {
      "q": "What is the name of Marinette's tiny red ladybug kwami in \"Miraculous Ladybug\"?",
      "a": "Tikki",
      "choices": [
        "Tikki",
        "Plagg",
        "Trixx",
        "Wayzz"
      ]
    },
    {
      "q": "What is the name of the colorful van the gang drives in \"Scooby-Doo\"?",
      "a": "The Mystery Machine",
      "choices": [
        "The Mystery Machine",
        "The Ghost Buster",
        "The Clue Cruiser",
        "The Sleuth Mobile"
      ]
    },
    {
      "q": "In \"Tom & Jerry,\" what is the name of the tough gray bulldog who often protects Jerry from Tom?",
      "a": "Spike",
      "choices": [
        "Spike",
        "Butch",
        "Brutus",
        "Tyke"
      ]
    },
    {
      "q": "In \"Looney Tunes,\" what famous catchphrase does Bugs Bunny say while chewing on a carrot?",
      "a": "\"Eh... what's up, Doc?\"",
      "choices": [
        "\"Eh... what's up, Doc?\"",
        "\"That's all, folks!\"",
        "\"Sufferin' succotash!\"",
        "\"I tawt I taw a puddy tat!\""
      ]
    },
    {
      "q": "What is Garfield the cat's absolute favorite food?",
      "a": "Lasagna",
      "choices": [
        "Lasagna",
        "Pepperoni pizza",
        "Spaghetti and meatballs",
        "Macaroni and cheese"
      ]
    },
    {
      "q": "What is the name of Snoopy's tiny yellow bird best friend in \"Peanuts\"?",
      "a": "Woodstock",
      "choices": [
        "Woodstock",
        "Linus",
        "Schroeder",
        "Franklin"
      ]
    },
    {
      "q": "In \"The Amazing World of Gumball,\" what kind of animal is Gumball's adoptive brother and best friend Darwin?",
      "a": "A goldfish with legs",
      "choices": [
        "A goldfish with legs",
        "A blue rabbit",
        "An orange tabby cat",
        "A green tree frog"
      ]
    },
    {
      "q": "In \"The Loud House,\" how many sisters does Lincoln Loud have?",
      "a": "10",
      "choices": [
        "10",
        "8",
        "12",
        "9"
      ]
    },
    {
      "q": "What is the name of Mickey Mouse's loyal yellow-orange pet dog?",
      "a": "Pluto",
      "choices": [
        "Pluto",
        "Goofy",
        "Max",
        "Bolt"
      ]
    },
    {
      "q": "In \"SpongeBob SquarePants,\" what is the name of SpongeBob's pet sea snail?",
      "a": "Gary",
      "choices": [
        "Larry",
        "Gary",
        "Sheldon",
        "Patrick"
      ]
    },
    {
      "q": "In \"SpongeBob SquarePants,\" what is the name of the squirrel from Texas who lives in an underwater glass treedome?",
      "a": "Sandy Cheeks",
      "choices": [
        "Pearl Krabs",
        "Mrs. Puff",
        "Sandy Cheeks",
        "Karen Plankton"
      ]
    },
    {
      "q": "In \"Bluey,\" what are the names of Bluey and Bingo's parents?",
      "a": "Bandit and Chilli",
      "choices": [
        "Stripe and Trixie",
        "Bandit and Chilli",
        "Lucky and Pat",
        "Rusty and Wendy"
      ]
    },
    {
      "q": "In \"Phineas and Ferb,\" what is the name of the boys' older sister who is always trying to \"bust\" them?",
      "a": "Candace",
      "choices": [
        "Isabella",
        "Vanessa",
        "Candace",
        "Stacy"
      ]
    },
    {
      "q": "In \"Gravity Falls,\" what are the names of the twin brother and sister who spend the summer with Grunkle Stan?",
      "a": "Dipper and Mabel",
      "choices": [
        "Dipper and Mabel",
        "Ford and Wendy",
        "Soos and Pacifica",
        "Gideon and Candy"
      ]
    },
    {
      "q": "In \"Avatar: The Last Airbender,\" what is the name of the banished Fire Nation prince who hunts the Avatar to restore his honor?",
      "a": "Zuko",
      "choices": [
        "Sokka",
        "Iroh",
        "Zuko",
        "Ozai"
      ]
    },
    {
      "q": "In \"The Owl House,\" what is the name of the magical realm where Luz Noceda trains to become a witch?",
      "a": "The Boiling Isles",
      "choices": [
        "The Enchanted Forest",
        "The Boiling Isles",
        "Mewni",
        "Amphibia"
      ]
    },
    {
      "q": "In \"Amphibia,\" what kind of creature is Sprig Plantar, Anne Boonchuy's best friend?",
      "a": "A pink frog",
      "choices": [
        "A green toad",
        "A blue newt",
        "A pink frog",
        "A yellow salamander"
      ]
    },
    {
      "q": "In \"Steven Universe,\" what magical gemstone is embedded in Steven's belly button?",
      "a": "Rose Quartz",
      "choices": [
        "Amethyst",
        "Garnet",
        "Rose Quartz",
        "Peridot"
      ]
    },
    {
      "q": "In \"We Bare Bears,\" what are the three species of bears who are brothers?",
      "a": "Grizzly, Panda, and Polar Bear",
      "choices": [
        "Black Bear, Panda, and Polar Bear",
        "Grizzly, Panda, and Polar Bear",
        "Grizzly, Koala, and Polar Bear",
        "Grizzly, Panda, and Sun Bear"
      ]
    },
    {
      "q": "In \"PAW Patrol,\" what is the name of the 10-year-old boy who leads the rescue pups?",
      "a": "Ryder",
      "choices": [
        "Chase",
        "Ryder",
        "Marshall",
        "Alex"
      ]
    },
    {
      "q": "In \"DuckTales,\" what are the names of Scrooge McDuck's three adventurous great-nephews?",
      "a": "Huey, Dewey, and Louie",
      "choices": [
        "Huey, Dewey, and Louie",
        "Alvin, Simon, and Theodore",
        "Yakko, Wakko, and Dot",
        "Ed, Edd, and Eddy"
      ]
    },
    {
      "q": "In \"Teenage Mutant Ninja Turtles,\" what is the name of the wise rat sensei who trained the four turtles?",
      "a": "Master Splinter",
      "choices": [
        "Casey Jones",
        "Master Splinter",
        "Shredder",
        "Krang"
      ]
    },
    {
      "q": "In \"Scooby-Doo,\" which member of Mystery Inc. is famous for losing her glasses and saying \"Jinkies!\"?",
      "a": "Velma",
      "choices": [
        "Daphne",
        "Velma",
        "Shaggy",
        "Fred"
      ]
    },
    {
      "q": "In \"The Powerpuff Girls,\" what accidental extra ingredient did Professor Utonium spill into sugar, spice, and everything nice?",
      "a": "Chemical X",
      "choices": [
        "Element Z",
        "Formula 9",
        "Chemical X",
        "Compound Q"
      ]
    },
    {
      "q": "In \"Ben 10,\" what is the name of the alien watch-like device that lets Ben Tennyson transform into different alien heroes?",
      "a": "The Omnitrix",
      "choices": [
        "The Ultimatrix",
        "The Omnitrix",
        "The Chronotrix",
        "The Galactrix"
      ]
    },
    {
      "q": "In \"Regular Show,\" what two animals are the best friends Mordecai and Rigby?",
      "a": "A blue jay and a raccoon",
      "choices": [
        "A hawk and a squirrel",
        "A blue jay and a raccoon",
        "A pigeon and a ferret",
        "A crow and a badger"
      ]
    },
    {
      "q": "In \"Star Wars: The Clone Wars,\" what is the name of Anakin Skywalker's Jedi Padawan?",
      "a": "Ahsoka Tano",
      "choices": [
        "Sabine Wren",
        "Ahsoka Tano",
        "Hera Syndulla",
        "Bo-Katan Kryze"
      ]
    },
    {
      "q": "In \"The Mandalorian,\" what is the real name of the Force-sensitive green child fans nicknamed \"Baby Yoda\"?",
      "a": "Grogu",
      "choices": [
        "Greef",
        "Grogu",
        "Yaddle",
        "Babu"
      ]
    },
    {
      "q": "In \"Stranger Things,\" what is the name of the small Indiana town where Eleven and her friends live?",
      "a": "Hawkins",
      "choices": [
        "Derry",
        "Hawkins",
        "Riverdale",
        "Sunnydale"
      ]
    },
    {
      "q": "In \"Wednesday,\" what is the name of the boarding school for outcasts that Wednesday Addams attends?",
      "a": "Nevermore Academy",
      "choices": [
        "Nevermore Academy",
        "Shadowbrook Academy",
        "Ravenwood School",
        "Blackthorn Academy"
      ]
    },
    {
      "q": "In \"Percy Jackson and the Olympians,\" which Greek god is Percy Jackson's father?",
      "a": "Poseidon",
      "choices": [
        "Zeus",
        "Hades",
        "Poseidon",
        "Apollo"
      ]
    },
    {
      "q": "In \"Ninjago: Masters of Spinjitzu,\" who is the wise older master who trains Kai, Jay, Cole, Zane, and Lloyd?",
      "a": "Master Wu",
      "choices": [
        "Lord Garmadon",
        "Master Wu",
        "Master Chen",
        "Sensei Yang"
      ]
    },
    {
      "q": "In \"Arthur,\" what kind of animal is Arthur Read?",
      "a": "An aardvark",
      "choices": [
        "A bear",
        "A mouse",
        "An aardvark",
        "A rabbit"
      ]
    },
    {
      "q": "In \"The Magic School Bus,\" what is the name of the adventurous teacher who takes her class on wild science field trips?",
      "a": "Ms. Frizzle",
      "choices": [
        "Ms. Frizzle",
        "Ms. Honey",
        "Ms. Krabappel",
        "Ms. Puff"
      ]
    }
  ],
  "superheroes": [
    {
      "q": "What is the name of the New York newspaper where Peter Parker works as a photographer in \"Spider-Man\"?",
      "a": "The Daily Bugle",
      "choices": [
        "The Daily Bugle",
        "The Daily Planet",
        "The Gotham Gazette",
        "The Daily Globe"
      ]
    },
    {
      "q": "What is the name of Tony Stark's AI computer assistant who helps run his Iron Man suit in the early Marvel movies?",
      "a": "J.A.R.V.I.S.",
      "choices": [
        "J.A.R.V.I.S.",
        "U.L.T.R.O.N.",
        "S.H.I.E.L.D.",
        "F.R.I.D.A.Y."
      ]
    },
    {
      "q": "What rare, super-strong fictional metal is Captain America's famous round shield made of?",
      "a": "Vibranium",
      "choices": [
        "Vibranium",
        "Adamantium",
        "Kryptonite",
        "Titanium"
      ]
    },
    {
      "q": "What is the name of Thor's enchanted hammer that only the worthy can lift?",
      "a": "Mjolnir",
      "choices": [
        "Mjolnir",
        "Stormbreaker",
        "Bifrost",
        "Gungnir"
      ]
    },
    {
      "q": "What kind of radiation accidentally turned scientist Bruce Banner into the Incredible Hulk?",
      "a": "Gamma radiation",
      "choices": [
        "Gamma radiation",
        "Cosmic radiation",
        "Solar radiation",
        "Ultraviolet radiation"
      ]
    },
    {
      "q": "What is the name of the hidden, technologically advanced African nation ruled by Black Panther?",
      "a": "Wakanda",
      "choices": [
        "Wakanda",
        "Sokovia",
        "Asgard",
        "Latveria"
      ]
    },
    {
      "q": "In \"Guardians of the Galaxy,\" what are the only three words Groot normally says?",
      "a": "\"I am Groot\"",
      "choices": [
        "\"I am Groot\"",
        "\"We are Guardians\"",
        "\"I am Rocket\"",
        "\"Save the galaxy\""
      ]
    },
    {
      "q": "What magical glowing relic does Doctor Strange wear around his neck to control time?",
      "a": "The Eye of Agamotto",
      "choices": [
        "The Eye of Agamotto",
        "The Cloak of Levitation",
        "The Tesseract",
        "The Darkhold"
      ]
    },
    {
      "q": "What special subatomic particles allow Ant-Man's suit to shrink him down to the size of an insect or grow giant?",
      "a": "Pym Particles",
      "choices": [
        "Pym Particles",
        "Stark Particles",
        "Quantum Dust",
        "Gamma Particles"
      ]
    },
    {
      "q": "What is the name of Batman's loyal butler who takes care of Wayne Manor and the Batcave?",
      "a": "Alfred Pennyworth",
      "choices": [
        "Alfred Pennyworth",
        "Commissioner Gordon",
        "Lucius Fox",
        "Harvey Dent"
      ]
    },
    {
      "q": "What fictional city does Batman protect from villains like the Joker and the Riddler?",
      "a": "Gotham City",
      "choices": [
        "Gotham City",
        "Metropolis",
        "Central City",
        "Star City"
      ]
    },
    {
      "q": "What glowing green mineral from Superman's home planet weakens him and takes away his powers?",
      "a": "Kryptonite",
      "choices": [
        "Kryptonite",
        "Vibranium",
        "Uru metal",
        "Adamantium"
      ]
    },
    {
      "q": "What is the name of Wonder Woman's glowing golden weapon that forces anyone tied up in it to tell the truth?",
      "a": "The Lasso of Truth",
      "choices": [
        "The Lasso of Truth",
        "The Sword of Justice",
        "The Shield of Athena",
        "The Bracelets of Victory"
      ]
    },
    {
      "q": "In DC Comics and movies, what is the secret identity of the famous Flash who works as a forensic scientist?",
      "a": "Barry Allen",
      "choices": [
        "Barry Allen",
        "Clark Kent",
        "Hal Jordan",
        "Arthur Curry"
      ]
    },
    {
      "q": "What legendary underwater kingdom is Aquaman the king of?",
      "a": "Atlantis",
      "choices": [
        "Atlantis",
        "Themyscira",
        "Asgard",
        "Krypton"
      ]
    },
    {
      "q": "On what desert planet with two suns did Luke Skywalker grow up in \"Star Wars\"?",
      "a": "Tatooine",
      "choices": [
        "Tatooine",
        "Jakku",
        "Hoth",
        "Naboo"
      ]
    },
    {
      "q": "Before turning to the dark side and becoming Darth Vader, what was his Jedi name?",
      "a": "Anakin Skywalker",
      "choices": [
        "Anakin Skywalker",
        "Obi-Wan Kenobi",
        "Mace Windu",
        "Qui-Gon Jinn"
      ]
    },
    {
      "q": "In \"The Mandalorian,\" what is the real name of the cute little green Force-sensitive child fans nicknamed \"Baby Yoda\"?",
      "a": "Grogu",
      "choices": [
        "Grogu",
        "Yaddle",
        "Boba",
        "Jango"
      ]
    },
    {
      "q": "On what swampy planet does Jedi Master Yoda live in exile when Luke Skywalker comes to train with him?",
      "a": "Dagobah",
      "choices": [
        "Dagobah",
        "Endor",
        "Naboo",
        "Kashyyyk"
      ]
    },
    {
      "q": "In \"Star Wars,\" what is the name of R2-D2's tall, golden, worrywart protocol droid best friend?",
      "a": "C-3PO",
      "choices": [
        "C-3PO",
        "BB-8",
        "K-2SO",
        "IG-11"
      ]
    },
    {
      "q": "What kind of tall, furry alien is Chewbacca in \"Star Wars\"?",
      "a": "A Wookiee",
      "choices": [
        "A Wookiee",
        "An Ewok",
        "A Jawa",
        "A Gungan"
      ]
    },
    {
      "q": "What special crystal powers a Jedi's lightsaber and gives its blade its color?",
      "a": "A kyber crystal",
      "choices": [
        "A kyber crystal",
        "An infinity stone",
        "A plasma gem",
        "A Force crystal"
      ]
    },
    {
      "q": "In \"Transformers,\" what is the name of the heroic leader of the Autobots who transforms into a red and blue semi-truck?",
      "a": "Optimus Prime",
      "choices": [
        "Optimus Prime",
        "Bumblebee",
        "Megatron",
        "Ironhide"
      ]
    },
    {
      "q": "What is the name of the evil robot faction led by Megatron in \"Transformers\"?",
      "a": "The Decepticons",
      "choices": [
        "The Decepticons",
        "The Autobots",
        "The Cybertrons",
        "The Predacons"
      ]
    },
    {
      "q": "In \"Guardians of the Galaxy,\" what Earth animal does the genius pilot and weapons expert Rocket look like?",
      "a": "A raccoon",
      "choices": [
        "A raccoon",
        "A badger",
        "A red panda",
        "A ferret"
      ]
    },
    {
      "q": "What is the name of the Brooklyn teenager who becomes Spider-Man in \"Spider-Man: Into the Spider-Verse\"?",
      "a": "Miles Morales",
      "choices": [
        "Miles Morales",
        "Peter Parker",
        "Miguel O'Hara",
        "Gwen Stacy"
      ]
    },
    {
      "q": "How many Infinity Stones are needed to complete the Infinity Gauntlet in the Marvel Cinematic Universe?",
      "a": "6",
      "choices": [
        "6",
        "5",
        "7",
        "8"
      ]
    },
    {
      "q": "What is the name of the giant rainbow bridge that connects Asgard to the other Nine Realms in Marvel's \"Thor\"?",
      "a": "The Bifrost",
      "choices": [
        "The Bifrost",
        "The Tesseract",
        "The Sanctum",
        "The Helicarrier"
      ]
    },
    {
      "q": "What indestructible fictional metal is bonded to Wolverine's skeleton and claws in \"X-Men\"?",
      "a": "Adamantium",
      "choices": [
        "Adamantium",
        "Vibranium",
        "Uru",
        "Promethium"
      ]
    },
    {
      "q": "What is the name of T'Challa's brilliant younger sister who designs Wakanda's high-tech gadgets and suits in \"Black Panther\"?",
      "a": "Shuri",
      "choices": [
        "Shuri",
        "Okoye",
        "Nakia",
        "Ramonda"
      ]
    },
    {
      "q": "What glowing device in Tony Stark's chest originally kept shrapnel from reaching his heart and powered his Iron Man armor?",
      "a": "The Arc Reactor",
      "choices": [
        "The Arc Reactor",
        "The Cosmic Cube",
        "The Quantum Core",
        "The Fusion Drive"
      ]
    },
    {
      "q": "What was the name of Captain America's best friend who later became the Winter Soldier?",
      "a": "Bucky Barnes",
      "choices": [
        "Bucky Barnes",
        "Sam Wilson",
        "Clint Barton",
        "Scott Lang"
      ]
    },
    {
      "q": "What is the name of Peter Quill's superhero alter ego in \"Guardians of the Galaxy\"?",
      "a": "Star-Lord",
      "choices": [
        "Star-Lord",
        "Nova",
        "Adam Warlock",
        "Yondu"
      ]
    },
    {
      "q": "What is the name of the major newspaper in Metropolis where Clark Kent works as a reporter?",
      "a": "The Daily Planet",
      "choices": [
        "The Daily Planet",
        "The Daily Bugle",
        "The Gotham Gazette",
        "The Metropolis Times"
      ]
    },
    {
      "q": "What was the name of Superman's destroyed home planet?",
      "a": "Krypton",
      "choices": [
        "Krypton",
        "Tamaran",
        "Thanagar",
        "Oa"
      ]
    },
    {
      "q": "What is the name of Batman's first Robin, who later grows up to become the hero Nightwing?",
      "a": "Dick Grayson",
      "choices": [
        "Dick Grayson",
        "Jason Todd",
        "Tim Drake",
        "Damian Wayne"
      ]
    },
    {
      "q": "What is the name of the hidden island of Amazon warriors where Wonder Woman grew up?",
      "a": "Themyscira",
      "choices": [
        "Themyscira",
        "Atlantis",
        "Genosha",
        "Apokolips"
      ]
    },
    {
      "q": "What glowing piece of jewelry gives a Green Lantern the power to create solid green constructs using willpower?",
      "a": "A Power Ring",
      "choices": [
        "A Power Ring",
        "A Mother Box",
        "A Star Sapphire",
        "A Cosmic Staff"
      ]
    },
    {
      "q": "Which Teen Titans hero can transform into almost any green animal on Earth?",
      "a": "Beast Boy",
      "choices": [
        "Beast Boy",
        "Cyborg",
        "Raven",
        "Starfire"
      ]
    },
    {
      "q": "What is the name of Han Solo's famous spaceship in \"Star Wars\"?",
      "a": "The Millennium Falcon",
      "choices": [
        "The Millennium Falcon",
        "The Razor Crest",
        "The Ghost",
        "The Enterprise"
      ]
    },
    {
      "q": "What is the name of the icy planet where the Rebel Alliance sets up Echo Base at the start of \"The Empire Strikes Back\"?",
      "a": "Hoth",
      "choices": [
        "Hoth",
        "Endor",
        "Naboo",
        "Mustafar"
      ]
    },
    {
      "q": "What rare, lightsaber-resistant metal is Mandalorian armor famously forged from in \"Star Wars\"?",
      "a": "Beskar",
      "choices": [
        "Beskar",
        "Durasteel",
        "Cortosis",
        "Phrik"
      ]
    },
    {
      "q": "Which Jedi Master trained Anakin Skywalker and later watched over young Luke Skywalker on Tatooine?",
      "a": "Obi-Wan Kenobi",
      "choices": [
        "Obi-Wan Kenobi",
        "Mace Windu",
        "Qui-Gon Jinn",
        "Plo Koon"
      ]
    },
    {
      "q": "What is the name of the giant moon-sized space station built by the Galactic Empire that can destroy an entire planet?",
      "a": "The Death Star",
      "choices": [
        "The Death Star",
        "Starkiller Base",
        "Star Destroyer",
        "The Executor"
      ]
    },
    {
      "q": "What is the name of the famous starship commanded by Captain James T. Kirk in the original \"Star Trek\" series?",
      "a": "USS Enterprise",
      "choices": [
        "USS Enterprise",
        "USS Voyager",
        "USS Defiant",
        "USS Discovery"
      ]
    },
    {
      "q": "What logical, pointy-eared alien species does First Officer Spock belong to in \"Star Trek\"?",
      "a": "Vulcan",
      "choices": [
        "Vulcan",
        "Klingon",
        "Romulan",
        "Andorian"
      ]
    },
    {
      "q": "What is the name of the loyal yellow Autobot scout in \"Transformers\" who often transforms into a Chevrolet Camaro?",
      "a": "Bumblebee",
      "choices": [
        "Bumblebee",
        "Jazz",
        "Ironhide",
        "Ratchet"
      ]
    },
    {
      "q": "In \"Back to the Future,\" what speed must Doc Brown's DeLorean reach to travel through time?",
      "a": "88 mph",
      "choices": [
        "88 mph",
        "65 mph",
        "100 mph",
        "120 mph"
      ]
    },
    {
      "q": "In \"Jurassic Park,\" how do scientists originally obtain the dinosaur DNA they use to clone dinosaurs?",
      "a": "From mosquitoes preserved in amber",
      "choices": [
        "From mosquitoes preserved in amber",
        "From frozen fossils in Antarctica",
        "From deep-sea volcanic vents",
        "From meteorites found in Mexico"
      ]
    },
    {
      "q": "In \"Doctor Who,\" what does the Doctor's time-traveling spacecraft, the TARDIS, look like on the outside?",
      "a": "A blue British police box",
      "choices": [
        "A blue British police box",
        "A red London telephone booth",
        "A silver rocket ship",
        "A yellow submarine"
      ]
    }
  ],
  "food": [
    {
      "q": "Which flavor replaced Lime in the original Skittles bag in 2013 before Lime returned in 2021?",
      "a": "Green Apple",
      "choices": [
        "Green Apple",
        "Kiwi",
        "Watermelon",
        "Pear"
      ]
    },
    {
      "q": "What do the two M's in M&M's stand for?",
      "a": "Mars and Murrie",
      "choices": [
        "Mars and Murrie",
        "Milk and Malt",
        "Melt and Munch",
        "Miller and Moore"
      ]
    },
    {
      "q": "Which candy company manufactures Reese's Peanut Butter Cups?",
      "a": "The Hershey Company",
      "choices": [
        "The Hershey Company",
        "Mars Incorporated",
        "Mondelez International",
        "Ferrara Candy Company"
      ]
    },
    {
      "q": "What is the famous two-part slogan for Sour Patch Kids?",
      "a": "First they're sour, then they're sweet",
      "choices": [
        "First they're sour, then they're sweet",
        "Taste the tangy, love the sweet",
        "Sour on the outside, sweet on the inside",
        "Pucker up, then power up"
      ]
    },
    {
      "q": "What is the name of the chewy, crunchy bite-sized Nerds candy that became a huge hit in 2020?",
      "a": "Nerds Gummy Clusters",
      "choices": [
        "Nerds Gummy Clusters",
        "Nerds Chewy Drops",
        "Nerds Crunch Bites",
        "Nerds Rainbow Pops"
      ]
    },
    {
      "q": "In Japan, Kit Kat is a popular good-luck gift for students because its name sounds like a Japanese phrase meaning what?",
      "a": "You will surely win",
      "choices": [
        "You will surely win",
        "Sweet good fortune",
        "Break for happiness",
        "Lucky chocolate bar"
      ]
    },
    {
      "q": "Besides milk chocolate, what three main ingredients are inside a classic Snickers bar?",
      "a": "Nougat, caramel, and peanuts",
      "choices": [
        "Nougat, caramel, and peanuts",
        "Nougat, fudge, and almonds",
        "Marshmallow, caramel, and peanuts",
        "Toffee, caramel, and hazelnuts"
      ]
    },
    {
      "q": "In Twix commercials, what is the playful rivalry between the two bars inside every package?",
      "a": "Left Twix vs. Right Twix",
      "choices": [
        "Left Twix vs. Right Twix",
        "Top Twix vs. Bottom Twix",
        "Sweet Twix vs. Crunchy Twix",
        "Original Twix vs. Classic Twix"
      ]
    },
    {
      "q": "What is the name of the colorful toucan mascot for Froot Loops cereal?",
      "a": "Toucan Sam",
      "choices": [
        "Toucan Sam",
        "Toucan Tony",
        "Toucan Pete",
        "Toucan Lou"
      ]
    },
    {
      "q": "What are the names of the three elf mascots on the Rice Krispies cereal box?",
      "a": "Snap, Crackle, and Pop",
      "choices": [
        "Snap, Crackle, and Pop",
        "Zip, Zap, and Zoom",
        "Crunch, Munch, and Pop",
        "Flip, Flap, and Pop"
      ]
    },
    {
      "q": "What is the name of the leprechaun mascot for Lucky Charms cereal?",
      "a": "Lucky the Leprechaun",
      "choices": [
        "Lucky the Leprechaun",
        "Clover the Leprechaun",
        "Charlie the Leprechaun",
        "Paddy the Leprechaun"
      ]
    },
    {
      "q": "What is Tony the Tiger's famous catchphrase for Frosted Flakes?",
      "a": "They're Grrreat!",
      "choices": [
        "They're Grrreat!",
        "They're Roaring Good!",
        "They're Totally Tiger-ific!",
        "They're Super Sweet!"
      ]
    },
    {
      "q": "What is the name of the pirate villain who tries to steal Cap'n Crunch cereal?",
      "a": "Jean LaFoote",
      "choices": [
        "Jean LaFoote",
        "Captain Blackbeard",
        "King Soggy",
        "Pete the Pirate"
      ]
    },
    {
      "q": "What kind of bird is Sonny, the energetic mascot for Cocoa Puffs?",
      "a": "A cuckoo bird",
      "choices": [
        "A cuckoo bird",
        "A toucan",
        "A rooster",
        "A parrot"
      ]
    },
    {
      "q": "What is the name of the purple, pear-shaped McDonald's mascot who went viral in 2023 with a birthday shake?",
      "a": "Grimace",
      "choices": [
        "Grimace",
        "Hamburglar",
        "Mayor McCheese",
        "Birdie"
      ]
    },
    {
      "q": "Which iconic McDonald's menu item was invented in 1967 by a franchise owner in Pittsburgh?",
      "a": "The Big Mac",
      "choices": [
        "The Big Mac",
        "Chicken McNuggets",
        "The Filet-O-Fish",
        "The Quarter Pounder"
      ]
    },
    {
      "q": "What animals appear on Chick-fil-A billboards holding signs that read 'Eat Mor Chikin'?",
      "a": "Cows",
      "choices": [
        "Cows",
        "Pigs",
        "Chickens",
        "Sheep"
      ]
    },
    {
      "q": "On which day of the week are all Chick-fil-A restaurants closed?",
      "a": "Sunday",
      "choices": [
        "Sunday",
        "Monday",
        "Wednesday",
        "Saturday"
      ]
    },
    {
      "q": "What distinctive shape are Wendy's hamburger patties?",
      "a": "Square",
      "choices": [
        "Square",
        "Round",
        "Triangle",
        "Oval"
      ]
    },
    {
      "q": "What is the name of Wendy's signature frozen dairy dessert?",
      "a": "Frosty",
      "choices": [
        "Frosty",
        "Blizzard",
        "McFlurry",
        "Concrete"
      ]
    },
    {
      "q": "What is the name of the crunchy corn taco shell coated in Doritos seasoning sold at Taco Bell?",
      "a": "Doritos Locos Tacos",
      "choices": [
        "Doritos Locos Tacos",
        "Doritos Crunchwrap",
        "Nacho Cheese Gordita",
        "Doritos Chalupa"
      ]
    },
    {
      "q": "Which fast food chain originally launched Mountain Dew Baja Blast as an exclusive drink?",
      "a": "Taco Bell",
      "choices": [
        "Taco Bell",
        "McDonald's",
        "Burger King",
        "Wendy's"
      ]
    },
    {
      "q": "On In-N-Out Burger's 'Not So Secret Menu,' what does ordering a burger 'Animal Style' include?",
      "a": "Mustard-cooked patty, pickles, grilled onions, and extra spread",
      "choices": [
        "Mustard-cooked patty, pickles, grilled onions, and extra spread",
        "Bacon, jalapeños, and barbecue sauce",
        "Two extra patties and melted cheddar cheese",
        "Onion rings, ranch dressing, and shredded lettuce"
      ]
    },
    {
      "q": "What is the name of Subway's classic 12-inch sandwich size?",
      "a": "Footlong",
      "choices": [
        "Footlong",
        "Yardstick",
        "Mega Sub",
        "Big Twelve"
      ]
    },
    {
      "q": "How many dots are shown on the classic Domino's Pizza logo?",
      "a": "Three",
      "choices": [
        "Three",
        "Four",
        "Five",
        "Six"
      ]
    },
    {
      "q": "What object is represented by the red shape in the Pizza Hut logo?",
      "a": "A red roof",
      "choices": [
        "A red roof",
        "A pizza slice",
        "A chef's hat",
        "A delivery box"
      ]
    },
    {
      "q": "What do Dairy Queen employees famously do with a Blizzard before handing it to you?",
      "a": "Flip it upside down",
      "choices": [
        "Flip it upside down",
        "Spin it on their finger",
        "Ring a counter bell",
        "Tap the cup twice"
      ]
    },
    {
      "q": "What does the Spanish-inspired brand name 'Doritos' roughly translate to in English?",
      "a": "Little golden things",
      "choices": [
        "Little golden things",
        "Crunchy triangles",
        "Spicy corn chips",
        "Little cheese bites"
      ]
    },
    {
      "q": "What is the name of the most famous spicy purple-bag flavor of Takis?",
      "a": "Fuego",
      "choices": [
        "Fuego",
        "Nitro",
        "Blue Heat",
        "Crunchy Fajita"
      ]
    },
    {
      "q": "What is the name of the sunglasses-wearing cheetah mascot for Cheetos?",
      "a": "Chester Cheetah",
      "choices": [
        "Chester Cheetah",
        "Charlie Cheetah",
        "Chase Cheetah",
        "Chico Cheetah"
      ]
    },
    {
      "q": "What is the official name of the orange cheesy dust that sticks to your fingers when you eat Cheetos?",
      "a": "Cheetle",
      "choices": [
        "Cheetle",
        "Cheesedust",
        "Cheeto Flake",
        "Orange Zing"
      ]
    },
    {
      "q": "What is the full name of the mustachioed mascot on the Pringles can?",
      "a": "Julius Pringles",
      "choices": [
        "Julius Pringles",
        "Mr. Crisp",
        "Barnaby Pringles",
        "Arthur Pringles"
      ]
    },
    {
      "q": "What mathematical saddle shape is a Pringles chip, which allows them to stack neatly without breaking?",
      "a": "Hyperbolic paraboloid",
      "choices": [
        "Hyperbolic paraboloid",
        "Concave oval",
        "Flat hexagon",
        "Parabolic cylinder"
      ]
    },
    {
      "q": "What is the famous slogan for Pepperidge Farm Goldfish crackers?",
      "a": "The snack that smiles back",
      "choices": [
        "The snack that smiles back",
        "Crunchy little fish",
        "Swim into flavor",
        "Baked to make you grin"
      ]
    },
    {
      "q": "In which year was the Oreo cookie first introduced in the United States?",
      "a": "1912",
      "choices": [
        "1912",
        "1925",
        "1938",
        "1950"
      ]
    },
    {
      "q": "What is the name of the Oreo variety that has twice as much creme filling as a regular Oreo?",
      "a": "Double Stuf",
      "choices": [
        "Double Stuf",
        "Mega Stuf",
        "Extra Creme",
        "Super Stuf"
      ]
    },
    {
      "q": "Which breakfast food company invented Pop-Tarts in 1964?",
      "a": "Kellogg's",
      "choices": [
        "Kellogg's",
        "General Mills",
        "Post",
        "Nabisco"
      ]
    },
    {
      "q": "In which U.S. city was Coca-Cola invented in 1886?",
      "a": "Atlanta, Georgia",
      "choices": [
        "Atlanta, Georgia",
        "New York, New York",
        "Chicago, Illinois",
        "Dallas, Texas"
      ]
    },
    {
      "q": "For which college football team was Gatorade originally invented in 1965?",
      "a": "Florida Gators",
      "choices": [
        "Florida Gators",
        "Alabama Crimson Tide",
        "Texas Longhorns",
        "Ohio State Buckeyes"
      ]
    },
    {
      "q": "Which two YouTubers co-founded the Prime Hydration drink brand in 2022?",
      "a": "Logan Paul and KSI",
      "choices": [
        "Logan Paul and KSI",
        "MrBeast and Airrack",
        "Dude Perfect and Mark Rober",
        "Jake Paul and Ryan Trahan"
      ]
    },
    {
      "q": "What two citrus flavors are combined in a classic Sprite soda?",
      "a": "Lemon and lime",
      "choices": [
        "Lemon and lime",
        "Orange and lemon",
        "Grapefruit and lime",
        "Lime and tangerine"
      ]
    },
    {
      "q": "How many different flavors are famously blended together in Dr Pepper?",
      "a": "23",
      "choices": [
        "23",
        "12",
        "18",
        "31"
      ]
    },
    {
      "q": "What number is hidden inside the pink 'BR' letters of the Baskin-Robbins logo?",
      "a": "31",
      "choices": [
        "31",
        "24",
        "15",
        "50"
      ]
    },
    {
      "q": "In which U.S. state was Ben & Jerry's ice cream founded in 1978?",
      "a": "Vermont",
      "choices": [
        "Vermont",
        "Maine",
        "Massachusetts",
        "New York"
      ]
    },
    {
      "q": "What is Crumbl Cookies famous for doing to its menu every single week?",
      "a": "Rotating in new cookie flavors",
      "choices": [
        "Rotating in new cookie flavors",
        "Giving away free milk",
        "Changing the shape of its cookies",
        "Offering only one flavor per day"
      ]
    },
    {
      "q": "What has been Dippin' Dots' famous slogan since it was invented in 1988?",
      "a": "The Ice Cream of the Future",
      "choices": [
        "The Ice Cream of the Future",
        "Tiny Drops of Joy",
        "Frozen Fun in Every Bead",
        "The Coolest Dots on Earth"
      ]
    },
    {
      "q": "What is the name of the chocolate and snack brand launched by YouTuber MrBeast in 2022?",
      "a": "Feastables",
      "choices": [
        "Feastables",
        "Beast Bites",
        "Crunchables",
        "Mr. Sweets"
      ]
    },
    {
      "q": "What mythical creature is featured on the green Starbucks logo?",
      "a": "A two-tailed mermaid (siren)",
      "choices": [
        "A two-tailed mermaid (siren)",
        "A winged dragon",
        "A sea serpent",
        "A golden phoenix"
      ]
    },
    {
      "q": "What kind of nut is the main flavor in Nutella spread?",
      "a": "Hazelnut",
      "choices": [
        "Hazelnut",
        "Peanut",
        "Almond",
        "Walnut"
      ]
    },
    {
      "q": "Which U.S. president was famous for keeping a jar of Jelly Belly jelly beans on his desk in the Oval Office?",
      "a": "Ronald Reagan",
      "choices": [
        "Ronald Reagan",
        "John F. Kennedy",
        "Abraham Lincoln",
        "Barack Obama"
      ]
    }
  ],
  "trends": [
    {
      "q": "What kind of mascot costume do the guys from Dude Perfect famously wear in their trick-shot and battle videos?",
      "a": "A giant panda",
      "choices": [
        "A giant panda",
        "A golden eagle",
        "A grizzly bear",
        "A Bengal tiger"
      ]
    },
    {
      "q": "What is the name of YouTuber MrBeast's popular chocolate and snack brand?",
      "a": "Feastables",
      "choices": [
        "Feastables",
        "Beast Bites",
        "Prime Crunch",
        "Beast Bars"
      ]
    },
    {
      "q": "Which NFL team does star quarterback Patrick Mahomes play for?",
      "a": "Kansas City Chiefs",
      "choices": [
        "Kansas City Chiefs",
        "Buffalo Bills",
        "San Francisco 49ers",
        "Philadelphia Eagles"
      ]
    },
    {
      "q": "In 2023, LeBron James passed Kareem Abdul-Jabbar to become the NBA's all-time leader in what statistic?",
      "a": "Career points scored",
      "choices": [
        "Career points scored",
        "Career three-pointers made",
        "Career blocked shots",
        "Career rebounds grabbed"
      ]
    },
    {
      "q": "NBA star Stephen Curry, famous for shooting deep three-pointers, has spent his entire career with which team?",
      "a": "Golden State Warriors",
      "choices": [
        "Golden State Warriors",
        "Los Angeles Lakers",
        "Boston Celtics",
        "Chicago Bulls"
      ]
    },
    {
      "q": "Which country did soccer superstar Lionel Messi lead to a dramatic World Cup championship in 2022?",
      "a": "Argentina",
      "choices": [
        "Argentina",
        "Brazil",
        "Spain",
        "Portugal"
      ]
    },
    {
      "q": "Basketball star Caitlin Clark broke the NCAA Division I all-time scoring record while playing college basketball for which university?",
      "a": "University of Iowa",
      "choices": [
        "University of Iowa",
        "University of Connecticut",
        "Louisiana State University",
        "University of South Carolina"
      ]
    },
    {
      "q": "Baseball superstar Shohei Ohtani is famous for being a rare \"two-way player,\" meaning he excels at both hitting and what other role?",
      "a": "Pitching",
      "choices": [
        "Pitching",
        "Catching",
        "Playing shortstop",
        "Playing center field"
      ]
    },
    {
      "q": "In which Olympic sport has Simone Biles won more World Championship and Olympic medals than any other athlete in history?",
      "a": "Artistic gymnastics",
      "choices": [
        "Artistic gymnastics",
        "Figure skating",
        "Platform diving",
        "Track and field"
      ]
    },
    {
      "q": "What position does Kansas City Chiefs star Travis Kelce play in football?",
      "a": "Tight end",
      "choices": [
        "Tight end",
        "Wide receiver",
        "Linebacker",
        "Running back"
      ]
    },
    {
      "q": "In which European country were LEGO bricks invented in 1932?",
      "a": "Denmark",
      "choices": [
        "Denmark",
        "Sweden",
        "Germany",
        "Norway"
      ]
    },
    {
      "q": "The name \"LEGO\" comes from two Danish words (\"leg godt\") that mean what in English?",
      "a": "Play well",
      "choices": [
        "Play well",
        "Build tall",
        "Snap tight",
        "Stack bricks"
      ]
    },
    {
      "q": "In the Pokémon Trading Card Game, what type of cards must you attach to a Pokémon so it can use its attacks?",
      "a": "Energy cards",
      "choices": [
        "Energy cards",
        "Trainer cards",
        "Stadium cards",
        "Item cards"
      ]
    },
    {
      "q": "Which fire-breathing Pokémon from the original 1999 Base Set is famous for being one of the rarest and most valuable holographic trading cards ever?",
      "a": "Charizard",
      "choices": [
        "Charizard",
        "Blastoise",
        "Venusaur",
        "Mewtwo"
      ]
    },
    {
      "q": "How many colored squares are on one side of a standard 3x3 Rubik's Cube?",
      "a": "9",
      "choices": [
        "9",
        "6",
        "12",
        "8"
      ]
    },
    {
      "q": "Which country was Ernő Rubik from when he invented the Rubik's Cube in 1974?",
      "a": "Hungary",
      "choices": [
        "Hungary",
        "Poland",
        "Switzerland",
        "Austria"
      ]
    },
    {
      "q": "What is printed inside the paper hangtag of every Squishmallows plush toy?",
      "a": "The character's name and short bio",
      "choices": [
        "The character's name and short bio",
        "A secret cheat code for Roblox",
        "A recipe for marshmallow frosting",
        "A numbered collector's checklist of the whole squad"
      ]
    },
    {
      "q": "Before Stanley's viral Quencher tumbler became a huge trend for water, what was the Stanley brand originally famous for making since 1913?",
      "a": "All-steel insulated vacuum thermoses",
      "choices": [
        "All-steel insulated vacuum thermoses",
        "Plastic lunchboxes for elementary schools",
        "Glass soda bottles for baseball stadiums",
        "Cast-iron camping skillets for outdoor cooking"
      ]
    },
    {
      "q": "What iconic bright color is classic Hot Wheels racing track famous for?",
      "a": "Orange",
      "choices": [
        "Orange",
        "Neon green",
        "Electric blue",
        "Bright yellow"
      ]
    },
    {
      "q": "In a standard game of UNO, how many cards does the next player have to draw when someone plays a Wild Draw Four card?",
      "a": "4",
      "choices": [
        "4",
        "2",
        "6",
        "8"
      ]
    },
    {
      "q": "In UNO, what does playing a Reverse card do during a game with three or more players?",
      "a": "Changes the direction of play",
      "choices": [
        "Changes the direction of play",
        "Forces everyone to swap hands",
        "Skips the next two players",
        "Makes the previous player draw two cards"
      ]
    },
    {
      "q": "In the classic board game Monopoly, how much money do you collect every time you pass \"GO\"?",
      "a": "$200",
      "choices": [
        "$200",
        "$100",
        "$500",
        "$250"
      ]
    },
    {
      "q": "What is the most expensive property you can buy on a standard U.S. Monopoly board?",
      "a": "Boardwalk",
      "choices": [
        "Boardwalk",
        "Park Place",
        "Pennsylvania Avenue",
        "Marvin Gardens"
      ]
    },
    {
      "q": "How many interlocking colored rings appear on the official Olympic flag?",
      "a": "5",
      "choices": [
        "5",
        "4",
        "6",
        "7"
      ]
    },
    {
      "q": "How often are the Summer Olympic Games normally held?",
      "a": "Every 4 years",
      "choices": [
        "Every 4 years",
        "Every 2 years",
        "Every 5 years",
        "Every 3 years"
      ]
    },
    {
      "q": "How many points is a touchdown worth in American football before the extra-point attempt?",
      "a": "6",
      "choices": [
        "6",
        "7",
        "3",
        "2"
      ]
    },
    {
      "q": "What is the name of the championship trophy awarded to the winner of the NFL's Super Bowl?",
      "a": "The Vince Lombardi Trophy",
      "choices": [
        "The Vince Lombardi Trophy",
        "The Stanley Cup",
        "The Larry O'Brien Trophy",
        "The Commissioner's Trophy"
      ]
    },
    {
      "q": "How many players from one team are allowed on the court at the same time during a regulation basketball game?",
      "a": "5",
      "choices": [
        "5",
        "6",
        "7",
        "4"
      ]
    },
    {
      "q": "In baseball, what is it called when a batter hits a home run with all three bases loaded?",
      "a": "A grand slam",
      "choices": [
        "A grand slam",
        "A hat trick",
        "A triple play",
        "A walk-off"
      ]
    },
    {
      "q": "What is the name of the famous championship trophy awarded each year to the winner of the NHL playoffs?",
      "a": "The Stanley Cup",
      "choices": [
        "The Stanley Cup",
        "The Vince Lombardi Trophy",
        "The Heisman Trophy",
        "The Davis Cup"
      ]
    },
    {
      "q": "In soccer, which player is the only one on a team allowed to use their hands inside the penalty area?",
      "a": "The goalkeeper",
      "choices": [
        "The goalkeeper",
        "The striker",
        "The midfielder",
        "The team captain"
      ]
    },
    {
      "q": "In tennis, what word is used to announce a score of zero?",
      "a": "Love",
      "choices": [
        "Love",
        "Deuce",
        "Fault",
        "Let"
      ]
    },
    {
      "q": "In golf, what is the term for completing a hole in one stroke under par?",
      "a": "A birdie",
      "choices": [
        "A birdie",
        "An eagle",
        "A bogey",
        "An albatross"
      ]
    },
    {
      "q": "Which Jamaican sprinter holds the world record for both the 100-meter and 200-meter dashes?",
      "a": "Usain Bolt",
      "choices": [
        "Usain Bolt",
        "Carl Lewis",
        "Noah Lyles",
        "Michael Johnson"
      ]
    },
    {
      "q": "Which American swimmer has won more Olympic gold medals (23) than any other athlete in history?",
      "a": "Michael Phelps",
      "choices": [
        "Michael Phelps",
        "Katie Ledecky",
        "Ryan Lochte",
        "Caeleb Dressel"
      ]
    },
    {
      "q": "Which city hosted the 2024 Summer Olympic Games?",
      "a": "Paris",
      "choices": [
        "Paris",
        "Tokyo",
        "London",
        "Los Angeles"
      ]
    },
    {
      "q": "What is the real first name of the famous YouTuber known as MrBeast?",
      "a": "Jimmy",
      "choices": [
        "Jimmy",
        "Ryan",
        "Mark",
        "Logan"
      ]
    },
    {
      "q": "Which former NASA engineer is famous on YouTube for building glitter-bomb packages and squirrel obstacle courses?",
      "a": "Mark Rober",
      "choices": [
        "Mark Rober",
        "Marques Brownlee",
        "Colin Furze",
        "William Osman"
      ]
    },
    {
      "q": "What is the name of the kid-friendly YouTube channel that started with a boy reviewing toys and grew into a huge toy brand?",
      "a": "Ryan's World",
      "choices": [
        "Ryan's World",
        "Blippi",
        "Vlad and Niki",
        "Like Nastya"
      ]
    },
    {
      "q": "What milestone award does YouTube send to a creator when their channel reaches 1 million subscribers?",
      "a": "The Gold Creator Award",
      "choices": [
        "The Gold Creator Award",
        "The Silver Creator Award",
        "The Diamond Creator Award",
        "The Ruby Creator Award"
      ]
    },
    {
      "q": "In what year was YouTube founded and its very first video (\"Me at the zoo\") uploaded?",
      "a": "2005",
      "choices": [
        "2005",
        "2001",
        "2008",
        "2010"
      ]
    },
    {
      "q": "In the daily word puzzle game Wordle, how many tries do you get to guess the secret five-letter word?",
      "a": "6",
      "choices": [
        "6",
        "5",
        "7",
        "4"
      ]
    },
    {
      "q": "What popular brand of foam-dart blasters was originally introduced by Parker Brothers in 1969 with a soft foam ball?",
      "a": "Nerf",
      "choices": [
        "Nerf",
        "Super Soaker",
        "Beyblade",
        "Hot Wheels"
      ]
    },
    {
      "q": "In the spinning-top battle toy franchise Beyblade, what is the name of the plastic arena where tops clash?",
      "a": "A Beystadium",
      "choices": [
        "A Beystadium",
        "A Battle Dome",
        "A Spin Ring",
        "A Duel Deck"
      ]
    },
    {
      "q": "What colorful, customizable foam clogs made by a Colorado company can be decorated with snap-in charms called Jibbitz?",
      "a": "Crocs",
      "choices": [
        "Crocs",
        "Hey Dude",
        "Birkenstocks",
        "Vans"
      ]
    },
    {
      "q": "In the classic board game Clue, what three things must a player correctly deduce to win the game?",
      "a": "The suspect, the weapon, and the room",
      "choices": [
        "The suspect, the weapon, and the room",
        "The suspect, the motive, and the time",
        "The weapon, the room, and the escape route",
        "The suspect, the accomplice, and the room"
      ]
    },
    {
      "q": "In the classic game Battleship, how many pegs long is the largest ship, the Aircraft Carrier?",
      "a": "5",
      "choices": [
        "5",
        "4",
        "6",
        "3"
      ]
    },
    {
      "q": "How many cards are in a standard deck of playing cards, not counting the Jokers?",
      "a": "52",
      "choices": [
        "52",
        "48",
        "54",
        "56"
      ]
    },
    {
      "q": "In Pokémon, what is the name of the iconic yellow Electric-type mascot who is Ash Ketchum's partner?",
      "a": "Pikachu",
      "choices": [
        "Pikachu",
        "Eevee",
        "Charmander",
        "Jigglypuff"
      ]
    },
    {
      "q": "What is the name of the paddle sport that combines elements of tennis, badminton, and ping-pong and became the fastest-growing sport in the U.S.?",
      "a": "Pickleball",
      "choices": [
        "Pickleball",
        "Squash",
        "Racquetball",
        "Padel"
      ]
    }
  ],
  "1900s": [
    {
      "q": "Before streaming and DVDs, what chunky rectangular plastic tape did families slide into a VCR and have to rewind after watching a movie?",
      "a": "A VHS tape",
      "choices": [
        "A VHS tape",
        "A floppy disk",
        "A vinyl record",
        "A compact disc"
      ]
    },
    {
      "q": "Released in 1995, which Pixar hit made history as the very first completely computer-animated feature film?",
      "a": "Toy Story",
      "choices": [
        "Toy Story",
        "A Bug’s Life",
        "Monsters, Inc",
        "Finding Nemo"
      ]
    },
    {
      "q": "In 1969, which American astronaut became the first human being to walk on the Moon?",
      "a": "Neil Armstrong",
      "choices": [
        "Neil Armstrong",
        "Buzz Aldrin",
        "John Glenn",
        "Alan Shepard"
      ]
    },
    {
      "q": "In 1989, Nintendo released a famous chunky gray handheld video game system that ran on 4 AA batteries. What was it called?",
      "a": "The Game Boy",
      "choices": [
        "The Game Boy",
        "The Nintendo DS",
        "The GameCube",
        "The Nintendo 64"
      ]
    },
    {
      "q": "Which legendary Chicago Bulls basketball star wore jersey number 23 and won six NBA championships in the 1990s?",
      "a": "Michael Jordan",
      "choices": [
        "Michael Jordan",
        "Magic Johnson",
        "Larry Bird",
        "Kobe Bryant"
      ]
    },
    {
      "q": "In the 1985 movie \"Back to the Future,\" what kind of sports car did Doc Brown turn into a time machine?",
      "a": "A DeLorean",
      "choices": [
        "A DeLorean",
        "A Corvette",
        "A Mustang",
        "A Camaro"
      ]
    },
    {
      "q": "What famous British rock band of four musicians — John, Paul, George, and Ringo — took over the world in the 1960s?",
      "a": "The Beatles",
      "choices": [
        "The Beatles",
        "The Rolling Stones",
        "Queen",
        "Led Zeppelin"
      ]
    },
    {
      "q": "In the 1939 classic \"The Wizard of Oz,\" what magical footwear does Dorothy click together three times to return to Kansas?",
      "a": "Ruby slippers",
      "choices": [
        "Ruby slippers",
        "Glass slippers",
        "Golden boots",
        "Diamond slippers"
      ]
    },
    {
      "q": "Which pop superstar from the 1980s was known as the \"King of Pop\" and made the Moonwalk dance move world-famous?",
      "a": "Michael Jackson",
      "choices": [
        "Michael Jackson",
        "Elvis Presley",
        "Prince",
        "Stevie Wonder"
      ]
    },
    {
      "q": "In 1993, which blockbuster movie brought cloned dinosaurs like a T-Rex and Velociraptors back to life at an island theme park?",
      "a": "Jurassic Park",
      "choices": [
        "Jurassic Park",
        "King Kong",
        "Godzilla",
        "The Land Before Time"
      ]
    },
    {
      "q": "What tiny egg-shaped keychain digital pet from 1996 forced kids to feed it and clean up after it so it would stay happy?",
      "a": "A Tamagotchi",
      "choices": [
        "A Tamagotchi",
        "A Furby",
        "A Beanie Baby",
        "A Polly Pocket"
      ]
    },
    {
      "q": "In 1937, which fairy tale became Walt Disney’s very first full-length animated movie?",
      "a": "Snow White and the Seven Dwarfs",
      "choices": [
        "Snow White and the Seven Dwarfs",
        "Cinderella",
        "Pinocchio",
        "Sleeping Beauty"
      ]
    },
    {
      "q": "In 1903, which two brothers built and flew the world’s first successful powered airplane at Kitty Hawk, North Carolina?",
      "a": "The Wright brothers",
      "choices": [
        "The Wright brothers",
        "The Warner brothers",
        "The Ringling brothers",
        "The Grimm brothers"
      ]
    },
    {
      "q": "In the 1982 sci-fi classic \"E.T. the Extra-Terrestrial,\" what famous two-word phrase does the friendly alien say while pointing at the sky?",
      "a": "Phone home",
      "choices": [
        "Phone home",
        "Beam up",
        "Go north",
        "Fly away"
      ]
    },
    {
      "q": "What iconic 1984 Russian puzzle video game challenges players to rotate and stack falling four-block shapes called Tetrominoes?",
      "a": "Tetris",
      "choices": [
        "Tetris",
        "Pac-Man",
        "Space Invaders",
        "Frogger"
      ]
    },
    {
      "q": "In 1979, Sony invented a portable cassette-tape music player with foam headphones that let people listen to music while walking. What was it called?",
      "a": "The Walkman",
      "choices": [
        "The Walkman",
        "The iPod",
        "The Boombox",
        "The Discman"
      ]
    },
    {
      "q": "In the 1994 Disney classic \"The Lion King,\" what is the Swahili phrase Timon and Pumbaa sing that means \"no worries\"?",
      "a": "Hakuna Matata",
      "choices": [
        "Hakuna Matata",
        "Simba Safari",
        "Jambo Bwana",
        "Asante Sana"
      ]
    },
    {
      "q": "What famous 1977 sci-fi movie first introduced audiences to Luke Skywalker, Princess Leia, Han Solo, and Darth Vader?",
      "a": "Star Wars",
      "choices": [
        "Star Wars",
        "Star Trek",
        "Close Encounters",
        "Lost in Space"
      ]
    },
    {
      "q": "Which 1950s singer from Memphis, Tennessee earned the famous nickname \"The King of Rock and Roll\"?",
      "a": "Elvis Presley",
      "choices": [
        "Elvis Presley",
        "Chuck Berry",
        "Frank Sinatra",
        "Johnny Cash"
      ]
    },
    {
      "q": "In 1984, which supernatural comedy movie featured four scientists catching ghosts in New York City with proton packs?",
      "a": "Ghostbusters",
      "choices": [
        "Ghostbusters",
        "Beetlejuice",
        "Gremlins",
        "The Addams Family"
      ]
    },
    {
      "q": "What famous fashion doll was invented by Ruth Handler in 1959 and named after her own daughter Barbara?",
      "a": "Barbie",
      "choices": [
        "Barbie",
        "American Girl",
        "Cabbage Patch Kid",
        "Raggedy Ann"
      ]
    },
    {
      "q": "In 1974, Hungarian professor Ernő Rubik invented what colorful six-sided twisting puzzle cube?",
      "a": "The Rubik’s Cube",
      "choices": [
        "The Rubik’s Cube",
        "The Magic 8-Ball",
        "Bop It",
        "The Etch A Sketch"
      ]
    },
    {
      "q": "In 1997, which massive historical romance movie told the story of a famous ocean liner that struck an iceberg in 1912?",
      "a": "Titanic",
      "choices": [
        "Titanic",
        "Poseidon",
        "Jaws",
        "The Perfect Storm"
      ]
    },
    {
      "q": "Before smartphones existed, what glowing little belt-clip gadget from the 1990s beeped to display a phone number so you could find a payphone?",
      "a": "A pager (beeper)",
      "choices": [
        "A pager (beeper)",
        "A walkie-talkie",
        "A compass",
        "A pocket calculator"
      ]
    },
    {
      "q": "Which 1980 arcade game star chomps dots through a maze while dodging four colorful ghosts named Blinky, Pinky, Inky, and Clyde?",
      "a": "Pac-Man",
      "choices": [
        "Pac-Man",
        "Donkey Kong",
        "Galaga",
        "Dig Dug"
      ]
    },
    {
      "q": "In Disney’s 1992 animated movie \"Aladdin,\" what is the name of Aladdin’s mischievous pet monkey?",
      "a": "Abu",
      "choices": [
        "Abu",
        "Iago",
        "Rajah",
        "Zazu"
      ]
    },
    {
      "q": "In Disney’s 1991 animated classic \"Beauty and the Beast,\" what enchanted object was the castle servant Lumière turned into?",
      "a": "A candelabra",
      "choices": [
        "A candelabra",
        "A mantel clock",
        "A teapot",
        "A feather duster"
      ]
    },
    {
      "q": "In Disney’s 1989 animated hit \"The Little Mermaid,\" what kind of sea creature is Ariel’s musical friend Sebastian?",
      "a": "A crab",
      "choices": [
        "A crab",
        "A lobster",
        "A flounder",
        "A seahorse"
      ]
    },
    {
      "q": "In Disney’s 1998 animated movie \"Mulan,\" what is the name of the tiny, fast-talking red dragon who tries to act as Mulan’s guardian?",
      "a": "Mushu",
      "choices": [
        "Mushu",
        "Cri-Kee",
        "Khan",
        "Yao"
      ]
    },
    {
      "q": "In the 1990 holiday comedy \"Home Alone,\" what city was Kevin McCallister’s family flying to for Christmas when they accidentally left him behind?",
      "a": "Paris",
      "choices": [
        "Paris",
        "London",
        "Miami",
        "New York"
      ]
    },
    {
      "q": "In the 1995 adventure movie \"Jumanji,\" what must players do in order to make all the escaped jungle animals and chaos disappear?",
      "a": "Finish the board game",
      "choices": [
        "Finish the board game",
        "Burn the game board",
        "Bury the dice in the woods",
        "Roll double sixes"
      ]
    },
    {
      "q": "In the 1996 live-action and animated movie \"Space Jam,\" which group of cartoon characters recruits NBA legend Michael Jordan to play a high-stakes basketball game?",
      "a": "The Looney Tunes",
      "choices": [
        "The Looney Tunes",
        "The Animaniacs",
        "The Flintstones",
        "The Jetsons"
      ]
    },
    {
      "q": "In the 1997 sci-fi comedy \"Men in Black,\" what does the pocket-sized silver gadget called a \"neuralyzer\" do when it flashes a bright light?",
      "a": "Erases people’s memories",
      "choices": [
        "Erases people’s memories",
        "Shrinks alien spaceships",
        "Translates alien languages",
        "Freezes time around it"
      ]
    },
    {
      "q": "In the 1971 musical movie \"Willy Wonka & the Chocolate Factory,\" how many Golden Tickets did Willy Wonka hide inside Wonka Bars around the world?",
      "a": "Five",
      "choices": [
        "Five",
        "Three",
        "Seven",
        "Ten"
      ]
    },
    {
      "q": "In Disney’s 1964 musical classic \"Mary Poppins,\" what famous 34-letter nonsense word does Mary Poppins sing when she has nothing else to say?",
      "a": "Supercalifragilisticexpialidocious",
      "choices": [
        "Supercalifragilisticexpialidocious",
        "Antidisestablishmentarianism",
        "Floccinaucinihilipilification",
        "Hippopotomonstrosesquippedaliophobia"
      ]
    },
    {
      "q": "In Disney’s 1967 animated movie \"The Jungle Book,\" what kind of animal is Baloo, the carefree friend who teaches Mowgli about \"The Bare Necessities\"?",
      "a": "A bear",
      "choices": [
        "A bear",
        "A panther",
        "An orangutan",
        "A tiger"
      ]
    },
    {
      "q": "In Disney’s 1942 animated classic \"Bambi,\" what is the name of the energetic young rabbit who teaches Bambi how to talk and ice-skate?",
      "a": "Thumper",
      "choices": [
        "Thumper",
        "Flower",
        "Clover",
        "Cottontail"
      ]
    },
    {
      "q": "In Disney’s 1941 animated movie \"Dumbo,\" what lucky object does Timothy Q. Mouse give Dumbo to help him believe he can fly?",
      "a": "A magic feather",
      "choices": [
        "A magic feather",
        "A golden peanut",
        "A circus ribbon",
        "A silver bell"
      ]
    },
    {
      "q": "In Disney’s 1950 animated classic \"Cinderella,\" what does the Fairy Godmother magically transform into a grand carriage for the royal ball?",
      "a": "A pumpkin",
      "choices": [
        "A pumpkin",
        "A watermelon",
        "A wooden barrel",
        "A wheelbarrow"
      ]
    },
    {
      "q": "In the 1981 adventure classic \"Raiders of the Lost Ark,\" what is archaeologist Indiana Jones famously terrified of?",
      "a": "Snakes",
      "choices": [
        "Snakes",
        "Spiders",
        "Heights",
        "Rats"
      ]
    },
    {
      "q": "Debuting as a full TV series in 1989, what is the name of the fictional town where Homer, Marge, Bart, Lisa, and Maggie Simpson live?",
      "a": "Springfield",
      "choices": [
        "Springfield",
        "Shelbyville",
        "Riverdale",
        "Mayberry"
      ]
    },
    {
      "q": "In the 1991 Nickelodeon cartoon \"Rugrats,\" what is the name of the brave, diaper-wearing baby who leads his friends on adventures and always carries a toy screwdriver?",
      "a": "Tommy Pickles",
      "choices": [
        "Tommy Pickles",
        "Chuckie Finster",
        "Phil DeVille",
        "Dil Pickles"
      ]
    },
    {
      "q": "In the long-running PBS Kids cartoon \"Arthur,\" which premiered in 1996, what kind of animal is Arthur Read?",
      "a": "An aardvark",
      "choices": [
        "An aardvark",
        "A bear",
        "A mouse",
        "A rabbit"
      ]
    },
    {
      "q": "In the 1993 educational TV show \"Bill Nye the Science Guy,\" what signature piece of clothing did Bill Nye always wear with his light-blue lab coat?",
      "a": "A bow tie",
      "choices": [
        "A bow tie",
        "A top hat",
        "A pair of red suspenders",
        "A checkered vest"
      ]
    },
    {
      "q": "In the 1994 animated science series \"The Magic School Bus,\" what is the name of Ms. Frizzle’s class pet lizard who rides along on every field trip?",
      "a": "Liz",
      "choices": [
        "Liz",
        "Spike",
        "Pascal",
        "Rango"
      ]
    },
    {
      "q": "On the classic children’s show \"Sesame Street,\" which first aired in 1969, what is the name of the grumpy green Muppet who lives inside a trash can?",
      "a": "Oscar the Grouch",
      "choices": [
        "Oscar the Grouch",
        "Grover",
        "Cookie Monster",
        "Kermit the Frog"
      ]
    },
    {
      "q": "At the start of every episode of \"Mister Rogers’ Neighborhood,\" which debuted in 1968, what two items did Fred Rogers famously change into while singing his theme song?",
      "a": "A cardigan sweater and sneakers",
      "choices": [
        "A cardigan sweater and sneakers",
        "A raincoat and rain boots",
        "A denim jacket and loafers",
        "A flannel shirt and slippers"
      ]
    },
    {
      "q": "Making his official debut in the 1940 Looney Tunes cartoon \"A Wild Hare,\" what famous catchphrase does Bugs Bunny say while munching on a carrot?",
      "a": "What’s up, Doc?",
      "choices": [
        "What’s up, Doc?",
        "That’s all, folks!",
        "Sufferin’ succotash!",
        "Be vewy, vewy quiet!"
      ]
    },
    {
      "q": "In the 1969 animated mystery series \"Scooby-Doo, Where Are You!,\" what is the name of the psychedelic green-and-blue van driven by Fred, Daphne, Velma, Shaggy, and Scooby?",
      "a": "The Mystery Machine",
      "choices": [
        "The Mystery Machine",
        "The Ghost Cruiser",
        "The Clue Mobile",
        "The Riddle Wagon"
      ]
    },
    {
      "q": "Premiering on Nickelodeon in 1999, what is the name of the underwater fast-food restaurant where SpongeBob SquarePants works as a fry cook?",
      "a": "The Krusty Krab",
      "choices": [
        "The Krusty Krab",
        "The Chum Bucket",
        "The Salty Spitoon",
        "The Kelp Shake"
      ]
    },
    {
      "q": "In the 1985 Nintendo Entertainment System hit \"Super Mario Bros.,\" what classic power-up makes Mario double in size so he can smash brick blocks?",
      "a": "A Super Mushroom",
      "choices": [
        "A Super Mushroom",
        "A Fire Flower",
        "A Super Star",
        "A 1-Up Mushroom"
      ]
    },
    {
      "q": "In Nintendo’s original 1986 adventure game \"The Legend of Zelda,\" what is the name of the sword-wielding hero in a green tunic you actually play as?",
      "a": "Link",
      "choices": [
        "Link",
        "Zelda",
        "Ganon",
        "Impa"
      ]
    },
    {
      "q": "Launched in 1991 as the speedy mascot for the Sega Genesis, what shiny objects does Sonic the Hedgehog collect to protect himself from enemies?",
      "a": "Golden rings",
      "choices": [
        "Golden rings",
        "Gold coins",
        "Power stars",
        "Silver gems"
      ]
    },
    {
      "q": "Released in 1996, which Nintendo home console was famous for its unusual three-pronged controller and the 3D launch hit \"Super Mario 64\"?",
      "a": "Nintendo 64",
      "choices": [
        "Nintendo 64",
        "Super Nintendo",
        "Nintendo GameCube",
        "Nintendo Wii"
      ]
    },
    {
      "q": "When Sony launched its original PlayStation in 1994, what four geometric shapes did it put on the controller’s main action buttons?",
      "a": "Triangle, Circle, Cross, and Square",
      "choices": [
        "Triangle, Circle, Cross, and Square",
        "A, B, X, and Y",
        "Star, Heart, Diamond, and Club",
        "Diamond, Star, Hexagon, and Oval"
      ]
    },
    {
      "q": "In the original \"Pokémon Red\" and \"Pokémon Blue\" Game Boy games (1996–1998), which three starter Pokémon does Professor Oak let you choose from?",
      "a": "Bulbasaur, Charmander, and Squirtle",
      "choices": [
        "Bulbasaur, Charmander, and Squirtle",
        "Pikachu, Eevee, and Jigglypuff",
        "Chikorita, Cyndaquil, and Totodile",
        "Treecko, Torchic, and Mudkip"
      ]
    },
    {
      "q": "Released by Atari in 1972 as one of the very first hit arcade video games, \"Pong\" was a simple black-and-white digital version of what real-life sport?",
      "a": "Table tennis",
      "choices": [
        "Table tennis",
        "Air hockey",
        "Baseball",
        "Basketball"
      ]
    },
    {
      "q": "Introduced in 1960, how do you erase a drawing on a classic red Etch A Sketch after twisting its two white knobs to make a picture?",
      "a": "Turn it upside down and shake it",
      "choices": [
        "Turn it upside down and shake it",
        "Slide a plastic bar across the bottom",
        "Press a red reset button on the back",
        "Twist both white knobs backward at once"
      ]
    },
    {
      "q": "Invented by a naval engineer and debuted in 1945, what coiled metal spring toy became famous for \"walking\" down a flight of stairs all by itself?",
      "a": "A Slinky",
      "choices": [
        "A Slinky",
        "A Yo-Yo",
        "A Pogo Stick",
        "A Hula Hoop"
      ]
    },
    {
      "q": "Before it was sold to kids as a colorful modeling clay in 1956, what surprising household job was Play-Doh originally invented to do?",
      "a": "Clean soot off wallpaper",
      "choices": [
        "Clean soot off wallpaper",
        "Plug tiny leaks in kitchen pipes",
        "Polish tarnished silver spoons",
        "Seal drafts around winter windows"
      ]
    },
    {
      "q": "When Mattel launched Hot Wheels die-cast toy cars in 1968, what signature color were the flexible snap-together racing tracks built for them?",
      "a": "Bright orange",
      "choices": [
        "Bright orange",
        "Jet black",
        "Neon green",
        "Electric blue"
      ]
    },
    {
      "q": "During the 1990s toy craze started by Ty Warner in 1993, what recognizable tag did collectors refuse to remove from their Beanie Babies?",
      "a": "A red heart-shaped tag",
      "choices": [
        "A red heart-shaped tag",
        "A gold star-shaped sticker",
        "A blue ribbon bow",
        "A silver metallic hang tag"
      ]
    },
    {
      "q": "What electronic furry owl-like toy became the must-have Christmas craze of 1998 because it spoke its own gibberish language called \"Furbish\" before learning English?",
      "a": "A Furby",
      "choices": [
        "A Furby",
        "A Hatchimal",
        "A Tickle Me Elmo",
        "A Tamagotchi"
      ]
    },
    {
      "q": "Invented by NASA aerospace engineer Lonnie Johnson in 1989, what pressurized water blaster revolutionized backyard summer water fights?",
      "a": "The Super Soaker",
      "choices": [
        "The Super Soaker",
        "The Slip ’N Slide",
        "The Nerf Blaster",
        "The Hydro Cannon"
      ]
    },
    {
      "q": "Before Wham-O started selling the plastic Frisbee in 1957, what everyday kitchen item were college students tossing around the yard that inspired its name?",
      "a": "Metal pie tins",
      "choices": [
        "Metal pie tins",
        "Wooden cutting boards",
        "Paper dinner plates",
        "Aluminum cake pans"
      ]
    },
    {
      "q": "Published by Parker Brothers in 1935, the classic U.S. Monopoly board names its properties—including Boardwalk and Park Place—after real streets in what city?",
      "a": "Atlantic City, New Jersey",
      "choices": [
        "Atlantic City, New Jersey",
        "New York City, New York",
        "Chicago, Illinois",
        "Boston, Massachusetts"
      ]
    },
    {
      "q": "What legendary New York Yankees slugger of the 1920s—nicknamed \"The Bambino\" and \"The Sultan of Swat\"—hit 714 career home runs?",
      "a": "Babe Ruth",
      "choices": [
        "Babe Ruth",
        "Lou Gehrig",
        "Mickey Mantle",
        "Joe DiMaggio"
      ]
    },
    {
      "q": "In 1947, Brooklyn Dodgers hero Jackie Robinson broke Major League Baseball’s color barrier wearing what iconic jersey number that is now retired by every MLB team?",
      "a": "42",
      "choices": [
        "42",
        "24",
        "7",
        "21"
      ]
    },
    {
      "q": "Three-time heavyweight boxing champion Muhammad Ali famously described his lightning-fast fighting style with the rhyme, \"Float like a butterfly, sting like a ___\"?",
      "a": "Bee",
      "choices": [
        "Bee",
        "Wasp",
        "Scorpion",
        "Hornet"
      ]
    },
    {
      "q": "Known as \"The Great One,\" legendary ice hockey superstar Wayne Gretzky wore what famous jersey number that is now retired across the entire NHL?",
      "a": "99",
      "choices": [
        "99",
        "88",
        "10",
        "66"
      ]
    },
    {
      "q": "At the 1999 X Games, skateboarding legend Tony Hawk made history by landing the first-ever \"900\"—a mid-air trick where you spin around how many full times?",
      "a": "Two and a half times",
      "choices": [
        "Two and a half times",
        "Two full times",
        "Three full times",
        "One and a half times"
      ]
    },
    {
      "q": "Released in 1977, what iconic British rock band created the stadium anthem \"We Will Rock You,\" famous for its stomp-stomp-clap rhythm?",
      "a": "Queen",
      "choices": [
        "Queen",
        "AC/DC",
        "Bon Jovi",
        "The Rolling Stones"
      ]
    },
    {
      "q": "In the 1990s, the hit British pop group behind \"Wannabe\" had five members nicknamed Scary, Sporty, Baby, Ginger, and Posh. What was the group called?",
      "a": "The Spice Girls",
      "choices": [
        "The Spice Girls",
        "Destiny’s Child",
        "The Backstreet Boys",
        "TLC"
      ]
    },
    {
      "q": "Which powerhouse pop singer released the holiday megahit \"All I Want for Christmas Is You\" in 1994, turning it into a Christmas tradition every December?",
      "a": "Mariah Carey",
      "choices": [
        "Mariah Carey",
        "Whitney Houston",
        "Celine Dion",
        "Madonna"
      ]
    },
    {
      "q": "In 1958, which toy company from Denmark patented the interlocking stud-and-tube plastic brick design that still snaps onto brand-new bricks made today?",
      "a": "LEGO",
      "choices": [
        "LEGO",
        "Playmobil",
        "Lincoln Logs",
        "Mega Bloks"
      ]
    },
    {
      "q": "In 1932, aviator Amelia Earhart made history by becoming the first woman to fly solo nonstop across which ocean?",
      "a": "The Atlantic Ocean",
      "choices": [
        "The Atlantic Ocean",
        "The Pacific Ocean",
        "The Indian Ocean",
        "The Arctic Ocean"
      ]
    },
    {
      "q": "In 1963, Dr. Martin Luther King Jr. delivered his famous \"I Have a Dream\" speech on the steps of which landmark in Washington, D.C.?",
      "a": "The Lincoln Memorial",
      "choices": [
        "The Lincoln Memorial",
        "The Washington Monument",
        "The U.S. Capitol",
        "The Jefferson Memorial"
      ]
    },
    {
      "q": "In 1955, which brave civil rights activist in Montgomery, Alabama refused to give up her bus seat, helping launch a historic boycott?",
      "a": "Rosa Parks",
      "choices": [
        "Rosa Parks",
        "Harriet Tubman",
        "Ruby Bridges",
        "Coretta Scott King"
      ]
    },
    {
      "q": "Which wild-haired, Nobel Prize-winning physicist became world-famous in the 1900s for the equation E = mc²?",
      "a": "Albert Einstein",
      "choices": [
        "Albert Einstein",
        "Isaac Newton",
        "Nikola Tesla",
        "Marie Curie"
      ]
    },
    {
      "q": "Completed in South Dakota in 1941, Mount Rushmore features the giant carved granite faces of how many U.S. presidents?",
      "a": "Four",
      "choices": [
        "Four",
        "Three",
        "Five",
        "Six"
      ]
    },
    {
      "q": "Opened in 1937, the famous reddish-orange Golden Gate Bridge spans the bay entrance of which California city?",
      "a": "San Francisco",
      "choices": [
        "San Francisco",
        "Los Angeles",
        "San Diego",
        "Sacramento"
      ]
    },
    {
      "q": "Walt Disney opened the very first Disneyland theme park in 1955 in which U.S. state?",
      "a": "California",
      "choices": [
        "California",
        "Florida",
        "Texas",
        "New York"
      ]
    },
    {
      "q": "Sixteen years after Disneyland, Walt Disney World opened near Orlando, Florida in 1971 with which iconic theme park as its very first?",
      "a": "Magic Kingdom",
      "choices": [
        "Magic Kingdom",
        "EPCOT",
        "Animal Kingdom",
        "Hollywood Studios"
      ]
    },
    {
      "q": "Founded in 1958 to lead America’s exploration of outer space, what four-letter acronym stands for the National Aeronautics and Space Administration?",
      "a": "NASA",
      "choices": [
        "NASA",
        "NOAA",
        "NATO",
        "NACA"
      ]
    },
    {
      "q": "Launched into orbit around Earth in 1990, what famous space telescope has captured thousands of jaw-dropping photos of distant galaxies?",
      "a": "The Hubble Space Telescope",
      "choices": [
        "The Hubble Space Telescope",
        "The James Webb Space Telescope",
        "The Kepler Space Telescope",
        "The Spitzer Space Telescope"
      ]
    },
    {
      "q": "In the 1990s, before Wi-Fi existed, families connected to the early World Wide Web through a noisy dial-up modem plugged into what?",
      "a": "A home telephone line",
      "choices": [
        "A home telephone line",
        "A television cable outlet",
        "A radio antenna",
        "A standard wall power outlet"
      ]
    },
    {
      "q": "Introduced in 1982 to replace cassette tapes and vinyl records, what shiny silver round discs used a tiny laser beam to play music?",
      "a": "Compact Discs (CDs)",
      "choices": [
        "Compact Discs (CDs)",
        "Floppy disks",
        "Blu-ray discs",
        "LaserDiscs"
      ]
    },
    {
      "q": "Before cell phones were everywhere, what did people have to drop into a public street-corner payphone to make a quick call?",
      "a": "Coins like quarters",
      "choices": [
        "Coins like quarters",
        "Postage stamps",
        "Subway tokens",
        "Paper dollar bills"
      ]
    },
    {
      "q": "Huge in the 1970s after debuting in 1948, what famous brand of instant camera popped out a paper photo that developed right before your eyes?",
      "a": "Polaroid",
      "choices": [
        "Polaroid",
        "Kodak",
        "Canon",
        "Nikon"
      ]
    },
    {
      "q": "In 1945, engineer Percy Spencer accidentally invented the microwave oven after radar waves melted what snack right inside his pocket?",
      "a": "A chocolate bar",
      "choices": [
        "A chocolate bar",
        "A stick of butter",
        "A marshmallow",
        "A caramel candy"
      ]
    },
    {
      "q": "In 1920, Earle Dickson invented a ready-to-use sticky bandage for his wife’s kitchen cuts and burns. What famous product did it become?",
      "a": "Band-Aids",
      "choices": [
        "Band-Aids",
        "Medical tape",
        "Ace bandages",
        "Gauze pads"
      ]
    },
    {
      "q": "In 1938, Ruth Wakefield invented one of America’s favorite desserts at the Toll House Inn by chopping up a chocolate bar into cookie dough. What did she create?",
      "a": "Chocolate chip cookies",
      "choices": [
        "Chocolate chip cookies",
        "Fudge brownies",
        "Snickerdoodles",
        "Peanut butter cookies"
      ]
    },
    {
      "q": "In 1905, an 11-year-old boy named Frank Epperson accidentally left a cup of flavored water with a stirring stick outside overnight in freezing weather, inventing what treat?",
      "a": "The Popsicle",
      "choices": [
        "The Popsicle",
        "The ice cream cone",
        "Cotton candy",
        "The snow cone"
      ]
    },
    {
      "q": "Launched nationwide in 1980 after a scientist accidentally created a super-weak glue, what famous little yellow paper squares stick to surfaces and peel right off?",
      "a": "Post-it Notes",
      "choices": [
        "Post-it Notes",
        "Index cards",
        "Bumper stickers",
        "Mailing labels"
      ]
    },
    {
      "q": "In Dr. Seuss’s classic 1957 book \"The Cat in the Hat,\" what are the names of the two chaotic red-suited creatures the Cat releases from a big red box?",
      "a": "Thing 1 and Thing 2",
      "choices": [
        "Thing 1 and Thing 2",
        "Tweedledum and Tweedledee",
        "Huey and Dewey",
        "Chip and Dale"
      ]
    },
    {
      "q": "In E.B. White’s beloved 1952 novel \"Charlotte’s Web,\" what kind of animal is Wilbur, the farm friend Charlotte saves by spinning words into her web?",
      "a": "A pig",
      "choices": [
        "A pig",
        "A lamb",
        "A goose",
        "A goat"
      ]
    },
    {
      "q": "Published in the U.K. in 1997 and the U.S. in 1998, what was the title of the very first Harry Potter book to introduce Hogwarts School of Witchcraft and Wizardry?",
      "a": "Harry Potter and the Sorcerer’s Stone",
      "choices": [
        "Harry Potter and the Sorcerer’s Stone",
        "Harry Potter and the Chamber of Secrets",
        "Harry Potter and the Goblet of Fire",
        "Harry Potter and the Prisoner of Azkaban"
      ]
    },
    {
      "q": "In Eric Carle’s famous 1969 picture book \"The Very Hungry Caterpillar,\" what does the caterpillar finally transform into at the end of the story?",
      "a": "A beautiful butterfly",
      "choices": [
        "A beautiful butterfly",
        "A giant moth",
        "A spotted ladybug",
        "A bright dragonfly"
      ]
    },
    {
      "q": "In Maurice Sendak’s 1963 picture book \"Where the Wild Things Are,\" what kind of animal suit is Max wearing when he gets sent to his room and sails to the island of monsters?",
      "a": "A wolf suit",
      "choices": [
        "A wolf suit",
        "A bear suit",
        "A lion suit",
        "A tiger suit"
      ]
    },
    {
      "q": "Before Google and Wikipedia existed, what giant A-to-Z set of heavy hardcover books did 1900s kids flip through to research school reports?",
      "a": "An encyclopedia set",
      "choices": [
        "An encyclopedia set",
        "A telephone directory",
        "A thesaurus",
        "An almanac"
      ]
    }
  ]
};
