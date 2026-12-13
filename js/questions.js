/**
 * Default Christmas Trivia Categories & 5th-Grade Starter Question Bank
 *
 * Teachers can use these built-in questions, click "Next Question",
 * or switch to "Read Own Question" mode during any round.
 */

export const DEFAULT_CATEGORIES = [
  {
    id: 'movies',
    name: 'Christmas Movies',
    shortName: 'Movies',
    icon: '🎬',
    color: '#B91C1C', // Crimson Red
    textColor: '#FFFDF7',
  },
  {
    id: 'songs',
    name: 'Holiday Songs',
    shortName: 'Songs',
    icon: '🎵',
    color: '#166534', // Evergreen Pine
    textColor: '#FFFDF7',
  },
  {
    id: 'santa',
    name: 'Santa & Reindeer',
    shortName: 'Santa',
    icon: '🦌',
    color: '#B45309', // Warm Gingerbread Gold
    textColor: '#FFFDF7',
  },
  {
    id: 'traditions',
    name: 'World Traditions',
    shortName: 'Traditions',
    icon: '🌍',
    color: '#1D4ED8', // Winter Night Blue
    textColor: '#FFFDF7',
  },
  {
    id: 'treats',
    name: 'Holiday Treats',
    shortName: 'Treats',
    icon: '🍪',
    color: '#9F1239', // Cranberry
    textColor: '#FFFDF7',
  },
  {
    id: 'winter',
    name: 'Winter & Snow',
    shortName: 'Winter',
    icon: '❄️',
    color: '#0F766E', // Frosted Spruce Teal
    textColor: '#FFFDF7',
  },
  {
    id: 'stories',
    name: 'Christmas Stories',
    shortName: 'Stories',
    icon: '📖',
    color: '#7C2D12', // Cinnamon Spice
    textColor: '#FFFDF7',
  },
  {
    id: 'northpole',
    name: 'North Pole Fun',
    shortName: 'North Pole',
    icon: '🎁',
    color: '#15803D', // Holly Green
    textColor: '#FFFDF7',
  },
];

export const QUESTION_BANK = {
  movies: [
    { q: 'In the movie "Elf," what are the four main food groups according to Buddy?', a: 'Candy, candy canes, candy corns, and syrup.' },
    { q: 'What is the name of the boy left behind in the movie "Home Alone"?', a: 'Kevin McCallister.' },
    { q: 'In "The Polar Express," what is the first gift of Christmas that the boy receives?', a: 'A silver sleigh bell from Santa’s sleigh.' },
    { q: 'What is the name of the Grinch’s loyal dog?', a: 'Max.' },
    { q: 'In "Frosty the Snowman," what magical item brings Frosty to life?', a: 'An old silk top hat.' },
    { q: 'In "Rudolph the Red-Nosed Reindeer," what does Hermey the Elf want to be instead of a toymaker?', a: 'A dentist.' },
    { q: 'In "The Santa Clause," what is the name of the head elf at the North Pole?', a: 'Bernard.' },
    { q: 'In "A Charlie Brown Christmas," who explains the true meaning of Christmas?', a: 'Linus.' },
    { q: 'What town does the Grinch live right above on Mount Crumpit?', a: 'Whoville.' },
    { q: 'In "Home Alone," where is Kevin’s family traveling for Christmas?', a: 'Paris, France.' },
  ],
  songs: [
    { q: 'In "Jingle Bells," what kind of sleigh are they riding in?', a: 'A one-horse open sleigh.' },
    { q: 'In "The Twelve Days of Christmas," what gift is given on the 5th day?', a: 'Five golden rings.' },
    { q: 'Finish this lyric: "You better watch out, you better not cry..."', a: '"You better not pout, I’m telling you why — Santa Claus is coming to town!"' },
    { q: 'In "Frosty the Snowman," what were Frosty’s eyes made out of?', a: 'Two eyes made out of coal.' },
    { q: 'What famous song begins with the words "Chestnuts roasting on an open fire"?', a: '"The Christmas Song."' },
    { q: 'In "We Wish You a Merry Christmas," what kind of pudding do the singers ask for?', a: 'Figgy pudding.' },
    { q: 'Which song tells the story of a boy who plays a musical instrument for baby Jesus?', a: '"The Little Drummer Boy."' },
    { q: 'In "Deck the Halls," what are we supposed to deck the halls with?', a: 'Boughs of holly.' },
    { q: 'In "Silent Night," what are the next two words after "Silent night"?', a: '"Holy night."' },
    { q: 'In "Up on the Housetop," whose feet go "click, click, click"?', a: 'The reindeer paws.' },
  ],
  santa: [
    { q: 'How many reindeer pull Santa’s sleigh when Rudolph leads the way?', a: '9 reindeer.' },
    { q: 'Name two of Santa’s reindeer whose names start with the letter "D".', a: 'Dasher, Dancer, or Donner.' },
    { q: 'Which reindeer shares a name with the Roman god of love?', a: 'Cupid.' },
    { q: 'What is Santa’s famous three-word laugh?', a: '"Ho, ho, ho!"' },
    { q: 'What does Santa check twice before Christmas Eve?', a: 'His Naughty and Nice list.' },
    { q: 'Which reindeer’s name means "lightning" in German?', a: 'Blitzen.' },
    { q: 'What is the name of Santa’s wife?', a: 'Mrs. Claus.' },
    { q: 'How does Santa usually enter a house on Christmas Eve?', a: 'Down the chimney.' },
    { q: 'What color is Santa’s belt?', a: 'Black (with a gold buckle).' },
    { q: 'Which reindeer’s name starts with the letter "V"?', a: 'Vixen.' },
  ],
  traditions: [
    { q: 'Which country started the tradition of putting up and decorating a Christmas tree?', a: 'Germany.' },
    { q: 'What plant do people traditionally hang in doorways during Christmas?', a: 'Mistletoe.' },
    { q: 'In Mexico, what is the popular star-shaped party object filled with candy at Christmas?', a: 'A piñata.' },
    { q: 'What is the day after Christmas (December 26) called in the UK and Canada?', a: 'Boxing Day.' },
    { q: 'In Spain and Latin America, how do you say "Merry Christmas"?', a: '¡Feliz Navidad!' },
    { q: 'What do children in the Netherlands leave by the fireplace instead of stockings?', a: 'Their shoes (or clogs).' },
    { q: 'What season is it during Christmas in Australia?', a: 'Summer!' },
    { q: 'What calendar has 24 little doors to count down the days to Christmas?', a: 'An Advent calendar.' },
    { q: 'What red-and-green flower is most closely associated with Christmas?', a: 'The poinsettia.' },
    { q: 'Where do people traditionally hang stockings on Christmas Eve?', a: 'By the fireplace (or chimney).' },
  ],
  treats: [
    { q: 'What two snacks are most commonly left out for Santa on Christmas Eve?', a: 'Milk and cookies.' },
    { q: 'What flavor is a classic red-and-white striped candy cane?', a: 'Peppermint.' },
    { q: 'What kind of spiced cookie is used to build edible Christmas houses?', a: 'Gingerbread.' },
    { q: 'What sweet, creamy holiday drink is often sprinkled with nutmeg?', a: 'Eggnog.' },
    { q: 'What snack is often left out for Santa’s reindeer?', a: 'Carrots.' },
    { q: 'What warm chocolate drink is often topped with mini marshmallows in winter?', a: 'Hot cocoa (hot chocolate).' },
    { q: 'In "The Night Before Christmas," what sweet treat danced in the children’s heads?', a: 'Sugarplums.' },
    { q: 'What dense holiday cake is famous for being packed with candied fruit and nuts?', a: 'Fruitcake.' },
    { q: 'What nut is famously "roasting on an open fire" during Christmas?', a: 'Chestnuts.' },
    { q: 'What letter does a candy cane look like when you turn it upside down?', a: 'The letter "J".' },
  ],
  winter: [
    { q: 'How many sides (or points) does a real snowflake almost always have?', a: 'Six sides.' },
    { q: 'At what temperature in Fahrenheit does water freeze into ice?', a: '32 degrees Fahrenheit (0°C).' },
    { q: 'What is the shortest day of the year in the Northern Hemisphere called?', a: 'The Winter Solstice.' },
    { q: 'What kind of trees stay green all winter long?', a: 'Evergreen trees (like pine, spruce, and fir).' },
    { q: 'What do we call a severe winter storm with strong winds and blowing snow?', a: 'A blizzard.' },
    { q: 'True or False: Polar bears live at the South Pole.', a: 'False! Polar bears live in the Arctic (North Pole region).' },
    { q: 'What are the colorful lights seen in the winter night sky near the North Pole called?', a: 'The Northern Lights (Aurora Borealis).' },
    { q: 'What word describes animals like bears sleeping deeply through the winter?', a: 'Hibernation.' },
    { q: 'What type of bird that cannot fly lives near the South Pole in icy weather?', a: 'A penguin.' },
    { q: 'What frozen hanging spikes of ice form on roof edges in winter?', a: 'Icicles.' },
  ],
  stories: [
    { q: 'Who is the grumpy old miser in Charles Dickens’s "A Christmas Carol"?', a: 'Ebenezer Scrooge.' },
    { q: 'How many ghosts visit Ebenezer Scrooge on Christmas Eve (including Jacob Marley)?', a: 'Four ghosts (Marley + Past, Present, and Yet to Come).' },
    { q: 'What is the famous opening line of "A Visit from St. Nicholas"?', a: '"\'Twas the night before Christmas, when all through the house..."' },
    { q: 'In "A Christmas Carol," what is the name of Bob Cratchit’s youngest son?', a: 'Tiny Tim.' },
    { q: 'Who wrote the book "How the Grinch Stole Christmas!"?', a: 'Dr. Seuss.' },
    { q: 'In "The Nutcracker," what villain does the Nutcracker battle?', a: 'The Mouse King.' },
    { q: 'What does Scrooge famously say when people wish him "Merry Christmas"?', a: '"Bah! Humbug!"' },
    { q: 'In "The Night Before Christmas," what creature was "not stirring"?', a: 'Not even a mouse.' },
    { q: 'In "The Polar Express" book, who is the author and illustrator?', a: 'Chris Van Allsburg.' },
    { q: 'In "How the Grinch Stole Christmas," how many sizes did the Grinch’s heart grow?', a: 'Three sizes.' },
  ],
  northpole: [
    { q: 'What helpers build all the toys in Santa’s workshop?', a: 'Elves.' },
    { q: 'What is the name of the famous ballet often performed at Christmas time?', a: 'The Nutcracker.' },
    { q: 'What shiny silver strands are often draped on Christmas trees?', a: 'Tinsel.' },
    { q: 'What do you put on the very top of a Christmas tree? (Name one common topper)', a: 'A star or an angel.' },
    { q: 'What color are the berries on a holly branch?', a: 'Red.' },
    { q: 'What are the three traditional colors of Christmas?', a: 'Red, green, and gold (or white).' },
    { q: 'What festive ring of evergreen branches is hung on front doors?', a: 'A wreath.' },
    { q: 'In what month is Christmas celebrated?', a: 'December.' },
    { q: 'What date is Christmas Eve?', a: 'December 24th.' },
    { q: 'What do people call a group of singers going door-to-door singing Christmas songs?', a: 'Carolers.' },
  ],
};
