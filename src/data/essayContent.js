const asset = (filePath) =>
  `${import.meta.env.BASE_URL}${filePath.replace(/^\//, '')}`;

/**
 * Documentary video configuration.
 * Replace the filename below if you rename or swap the MP4 file in /public.
 */
export const DOCUMENTARY_VIDEO_SRC = asset('Korean_Food_Culture_Final.mp4');
export const DOCUMENTARY_POSTER_SRC = asset('images/hero-table.jpg');
export const HERO_IMAGE_SRC = asset('images/hero-table.jpg');

export const PROJECT_META = {
  title: 'Korean Food Culture: History, Traditions, and Global Influence',
  studentFullName: 'SHRESTHA SUDIP',
  essayAuthor: 'Sudeep Shrestha',
  studentId: '2530116',
  program: 'IT',
};

export const NAV_GROUPS = [
  { type: 'link', label: 'Home', href: '#home', id: 'home' },
  {
    type: 'dropdown',
    id: 'culture-menu',
    label: 'Culture & History',
    items: [
      {
        num: '01',
        label: 'Introduction',
        note: 'Foundations of Korean cuisine',
        href: '#introduction',
        id: 'introduction',
      },
      {
        num: '02',
        label: 'History',
        note: 'Five eras of culinary heritage',
        href: '#history',
        id: 'history',
      },
      {
        num: '03',
        label: 'Traditional Meals',
        note: 'Rice, soup, kimchi & shared table',
        href: '#traditional-meals',
        id: 'traditional-meals',
      },
      {
        num: '05',
        label: 'Fermentation',
        note: 'Jang pastes & earthenware jars',
        href: '#fermentation',
        id: 'fermentation',
      },
      {
        num: '06',
        label: 'Food Traditions',
        note: 'Tteokguk, Songpyeon & Kimjang',
        href: '#food-traditions',
        id: 'food-traditions',
      },
    ],
  },
  { type: 'link', label: 'Famous Foods', href: '#famous-foods', id: 'famous-foods' },
  {
    type: 'dropdown',
    id: 'regions-menu',
    label: 'Regions & Global',
    items: [
      {
        num: '07',
        label: 'Regional Food',
        note: 'Seoul, Jeolla, Gyeongsang, Gangwon & Jeju',
        href: '#regional-food',
        id: 'regional-food',
      },
      {
        num: '08',
        label: 'Modern Culture',
        note: 'Convenience stores, cities & delivery',
        href: '#modern-culture',
        id: 'modern-culture',
      },
      {
        num: '09',
        label: 'Global Influence',
        note: 'K-dramas, K-pop & worldwide reach',
        href: '#global-influence',
        id: 'global-influence',
      },
      {
        num: '11',
        label: 'Photo Gallery',
        note: 'Korean culinary visual archive',
        href: '#gallery',
        id: 'gallery',
      },
      {
        num: '12',
        label: 'References',
        note: '29 academic & cultural citations',
        href: '#references',
        id: 'references',
      },
    ],
  },
  { type: 'link', label: 'Documentary', href: '#documentary', id: 'documentary' },
  { type: 'cta', label: 'Quiz', href: '#quiz', id: 'quiz' },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Introduction', href: '#introduction', id: 'introduction' },
  { label: 'History', href: '#history', id: 'history' },
  { label: 'Traditional Meals', href: '#traditional-meals', id: 'traditional-meals' },
  { label: 'Famous Foods', href: '#famous-foods', id: 'famous-foods' },
  { label: 'Food Traditions', href: '#food-traditions', id: 'food-traditions' },
  { label: 'Regional Food', href: '#regional-food', id: 'regional-food' },
  { label: 'Modern Culture', href: '#modern-culture', id: 'modern-culture' },
  { label: 'Global Influence', href: '#global-influence', id: 'global-influence' },
  { label: 'Documentary', href: '#documentary', id: 'documentary' },
  { label: 'Quiz', href: '#quiz', id: 'quiz' },
];

export const INTRODUCTION_DATA = {
  image: asset('images/intro-meal.jpg'),
  imageAlt:
    'Steaming bowl of traditional Korean kimchi stew served in an earthenware pot with tofu and green onions',
  imageCaption:
    'Traditional Korean cooking balances warmth, fermentation, seasonal vegetables, and communal dining.',
  paragraphs: [
    "Food is of course fundamental to any culture and tells you so much about a country's history, its way of life, its climate and its traditions. In Korea it is very much a part of family and social life. A typical Korean meal will consist of rice, vegetables, soup, grilled food and of course the fermented foods with kimchi being the most prominent of these.",
    "Korea has four seasons and the mountains and seas have had a huge influence on the cuisine. In the past, food had to be preserved for the long, brutal winters and fermentation was therefore a very important aspect of Korean cooking. It's no surprise that Korean food is now so popular around the world, in no small part due to Korean dramas, music, films and social media. This essay looks at the history of Korean food, the typical dishes, the food traditions, the regional variations and the reasons for its global popularity.",
  ],
};

export const HISTORY_TIMELINE = [
  {
    id: 'early',
    step: '01',
    period: 'Early Korean Food',
    eraLabel: 'Ancient & Prehistoric Foundations',
    text: 'Korean food culture has a long history. In the early days they would have eaten whatever was available, i.e. grains, vegetables, beans, fish and meat. They cooked and stored their food in pottery. The main crops were rice, millet, barley and soybeans. Given that much of Korea is mountainous with very limited arable land, the meals were based on what was available locally.',
    image: asset('images/history-early.jpg'),
    imageAlt:
      'Ancient Korean comb-pattern earthenware pottery vessel used for cooking and storing early grains',
    caption: 'Early Korean earthenware pottery used to cook and store grains and local harvests.',
  },
  {
    id: 'three-kingdoms',
    step: '02',
    period: 'Three Kingdoms Period',
    eraLabel: 'Fermentation & Buddhist Influence',
    text: 'During the Three Kingdoms period there was a huge advance in food preparation and fermentation. Soybeans were used to make a whole range of fermented foods and sauces. Buddhism also had an influence on Korean cooking with some communities adopting a vegetarian diet.',
    image: asset('images/history-three-kingdoms.jpg'),
    imageAlt:
      'Traditional Korean Buddhist vegetarian temple meal featuring seasonal mountain vegetables in wooden bowls',
    caption: 'Plant-focused temple cuisine reflecting the culinary influence of Buddhism.',
  },
  {
    id: 'goryeo',
    step: '03',
    period: 'Goryeo Dynasty',
    eraLabel: 'Cultural Exchange & New Dishes',
    text: 'In the Goryeo period Buddhist practice was still very much in the forefront of food culture and the transmission of food ways. Contact with other cultures brought with it the introduction of noodles, dumplings and all sorts of meat dishes.',
    image: asset('images/history-goryeo.jpg'),
    imageAlt:
      'Platter of traditional handmade Korean mandu dumplings introduced through cultural exchange',
    caption: 'Handmade dumplings and noodle traditions grew through cross-cultural contact.',
  },
  {
    id: 'joseon',
    step: '04',
    period: 'Joseon Dynasty',
    eraLabel: 'Royal Court & Family Heritage',
    text: 'In the Joseon period food was very much a part of family life and of the royal ceremonies and the everyday life of the court. Recipes were recorded and methods of cooking were transmitted from one generation to the next.',
    image: asset('images/history-joseon.jpg'),
    imageAlt:
      'Joseon Dynasty royal court dining table set with brass bowls of rice, soups, and ceremonial dishes',
    caption: 'Joseon royal court dining showcased refined preparation and recorded culinary traditions.',
  },
  {
    id: 'modern-evolution',
    step: '05',
    period: 'Modern Korean Food',
    eraLabel: 'Chili Peppers & Lasting Foundations',
    text: "Some of the ingredients we now associate with Korean food weren't part of the traditional diet at all. Chili peppers are a case in point having been introduced at a later date and having had a massive effect on the flavor and presentation of many dishes. They were slowly incorporated into kimchi, sauces and all manner of spicy foods. The cuisine has of course evolved over the years but rice, the vegetables, the soups and the fermented seasonings have always been the bedrock.",
    image: asset('images/history-modern.jpg'),
    imageAlt:
      'Vibrant Korean red chili peppers that transformed kimchi, pastes, and spicy sauces',
    caption: 'Red chili peppers reshaped Korean flavors while rice, soups, and fermentation remained central.',
  },
];

export const TRADITIONAL_MEALS_DATA = {
  paragraphs: [
    "A traditional Korean meal is rice, soup, kimchi and a number of side dishes. You don't serve the courses one after the other, you just put all the dishes on the table and then you go and pick what you want to eat with your rice. You don't necessarily eat it all with your rice, some of the stews and side dishes will be shared. The side dishes can be anything from seasoned vegetables through to fish, eggs, tofu and meat. It's all there to give you a broad range of tastes and textures in one meal.",
    'Korean meals highlight the importance of sharing. Many families eat together and talk during meals. Traditionally, younger people wait for older people to start eating as a sign of respect. Although eating habits are changing, sharing food remains a key part of Korean dining culture.',
  ],
  highlights: [
    {
      title: 'Steamed Rice',
      subtitle: 'The Anchor of Every Table',
      image: asset('images/meal-rice.jpg'),
      alt: 'Freshly steamed bowl of white Korean rice served as the foundation of a traditional meal',
      caption: 'Each diner begins with an individual bowl of freshly steamed rice.',
    },
    {
      title: 'Warm Soup and Stew',
      subtitle: 'Comforting Savory Broth',
      image: asset('images/meal-soup.jpg'),
      alt: 'Traditional bubbling Korean soybean paste stew served hot in a dark clay pot',
      caption: 'Soups and bubbling stews accompany rice and are frequently shared across the table.',
    },
    {
      title: 'Kimchi and Side Dishes',
      subtitle: 'Shared Textures and Flavors',
      image: asset('images/meal-banchan.jpg'),
      alt: 'Assortment of traditional Korean side dishes including seasoned vegetables, braised potatoes, and pickled delicacies',
      caption: 'Multiple shared side dishes bring contrast, color, and balance to a single spread.',
    },
  ],
};

export const FAMOUS_FOODS_INTRO =
  "Some are everyday foods, others are the kind of dish you'd find in a restaurant or one you'd have at a celebration or family get together.";

export const FAMOUS_FOODS = [
  {
    id: 'kimchi',
    number: '01',
    name: 'Kimchi',
    category: 'Fermented Staple',
    flavorProfile: 'Tangy, Spicy & Salty',
    keyIngredients: 'Napa cabbage or radish, salt, garlic, ginger, chili',
    servingContext: 'Everyday side dish, kimchi stew, and kimchi fried rice',
    image: asset('images/food-kimchi.jpg'),
    alt: 'Traditional napa cabbage kimchi seasoned with red chili, garlic, and ginger on a white dish',
    description:
      'Kimchi is one of the most famous Korean foods. It is made by fermenting napa cabbage or radish with salt, garlic, ginger, and some chili. Kimchi has a strong, tangy, spicy, and salty flavor. It is usually served as a side dish with rice, but is also used in kimchi stew and kimchi fried rice. Many Korean families prepare large amounts of kimchi for the winter.',
  },
  {
    id: 'bibimbap',
    number: '02',
    name: 'Bibimbap',
    category: 'Mixed Rice Bowl',
    flavorProfile: 'Savory, Nutty & Spicy',
    keyIngredients: 'Rice, assorted vegetables, egg, beef, sesame oil, red pepper paste',
    servingContext: 'Colorful, complete one-bowl meal mixed right before eating',
    image: asset('images/food-bibimbap.jpg'),
    alt: 'Hot stone pot bibimbap topped with carrots, spinach, bean sprouts, mushrooms, red pepper paste, and egg yolk',
    description:
      'Bibimbap is a rice bowl topped with various vegetables, an egg, and sometimes beef. It is usually served with sesame oil and spicy red pepper paste. Before eating, you mix all the ingredients together. This colorful and filling dish combines rice, vegetables, and protein in one bowl.',
  },
  {
    id: 'bulgogi',
    number: '03',
    name: 'Bulgogi',
    category: 'Marinated Beef',
    flavorProfile: 'Sweet & Savory',
    keyIngredients: 'Thinly sliced beef, soy sauce, garlic, sugar, sesame oil',
    servingContext: 'Family meals and restaurant dining alongside rice and vegetables',
    image: asset('images/food-bulgogi.jpg'),
    alt: 'Thinly sliced marinated bulgogi beef garnished with sesame seeds in a traditional Korean brass dish',
    description:
      'Bulgogi is thinly sliced beef marinated in a mixture that usually includes soy sauce, garlic, sugar, and sesame oil. The beef is then grilled or pan-fried. This dish is sweet and savory, and is typically served with rice and vegetables. Bulgogi is popular for both family meals and restaurant dining.',
  },
  {
    id: 'samgyeopsal',
    number: '04',
    name: 'Korean Barbecue and Samgyeopsal',
    category: 'Tabletop Grill',
    flavorProfile: 'Rich, Smoky & Fresh',
    keyIngredients: 'Pork belly, lettuce wraps, garlic, savory dipping sauces',
    servingContext: 'Highly social meal cooked and shared together around a tabletop grill',
    image: asset('images/food-samgyeopsal.jpg'),
    alt: 'Golden grilled samgyeopsal pork belly slices served hot next to a Korean tabletop barbecue grill',
    description:
      'Korean BBQ involves cooking meat on a grill, usually placed in the center of the table. Samgyeopsal is grilled pork belly. After cooking, the meat is wrapped in a leaf, often lettuce, with sauces and garlic added. This meal is very social, as everyone cooks and eats together at the table.',
  },
  {
    id: 'samgyetang',
    number: '05',
    name: 'Samgyetang',
    category: 'Nourishing Soup',
    flavorProfile: 'Aromatic, Herbal & Mild',
    keyIngredients: 'Small whole chicken, rice, ginseng, garlic, jujube dates',
    servingContext: 'Served piping hot, often enjoyed in summer to restore energy and strength',
    image: asset('images/food-samgyetang.jpg'),
    alt: 'Traditional Korean samgyetang whole chicken soup simmered with ginseng root, garlic, and red dates',
    description:
      "Samgyetang is a chicken soup (with a small whole chicken, rice, ginseng, garlic and dates) which is cooked until the chicken is tender and then served hot. It's sometimes eaten in the summer as it's traditionally thought to restore energy and strength.",
  },
  {
    id: 'japchae',
    number: '06',
    name: 'Japchae',
    category: 'Festive Noodles',
    flavorProfile: 'Lightly Sweet & Savory',
    keyIngredients: 'Sweet potato starch glass noodles, vegetables, beef, soy sauce, sesame oil',
    servingContext: 'Traditionally served at celebrations and family gatherings',
    image: asset('images/food-japchae.jpg'),
    alt: 'Glossy Korean japchae glass noodles stir-fried with colorful sliced vegetables and sesame seeds',
    description:
      'Japchae is a dish made with glass noodles, usually from sweet potato starch, along with vegetables and sometimes beef. The ingredients are cooked and mixed with soy sauce and plenty of sesame oil. Japchae is slightly sweet and savory, and is traditionally served at celebrations and family gatherings.',
  },
  {
    id: 'tteokbokki',
    number: '07',
    name: 'Tteokbokki',
    category: 'Street Food Icon',
    flavorProfile: 'Sweet, Spicy & Slightly Salty',
    keyIngredients: 'Chewy rice cakes, spicy red sauce, fish cakes, vegetables',
    servingContext: 'Widely available popular snack at Korean street food stalls',
    image: asset('images/food-tteokbokki.jpg'),
    alt: 'Steaming pan of glossy red tteokbokki chewy rice cakes simmered with scallions in spicy sauce',
    description:
      'Tteokbokki is a popular Korean street food made of chewy rice cakes cooked in a spicy sauce, often with fish cakes and vegetables. This dish is sweet, spicy, and slightly salty, and is widely available at street food stalls as a popular snack.',
  },
];

export const FERMENTATION_DATA = {
  paragraphs: [
    'Fermentation is one of the most important parts of Korean food culture. In the past, fresh food was hard to find in winter, so families needed ways to preserve vegetables and other produce. Fermentation solved this problem and created strong, distinctive flavors.',
    'Kimchi is a classic example. Vegetables are salted, seasoned, and left to ferment. Helpful bacteria drive the fermentation, producing acids that give kimchi its sour taste. The flavor changes as it ferments, so some people prefer fresh kimchi, while others like it more sour.',
    'Korean cooking also relies on fermented soya products. Doenjang is a thick soya paste used in soups and sauces. Ganjang is Korean soya sauce (adds a salty/savoury element to the food). Gochujang is a red chilli paste which is a mixture of spicy, sweet and savoury. All of these are used in a great many of the dishes.',
    'Traditionally, families stored fermented foods in large earthenware jars. The skills for making these foods were passed from generation to generation. In many places, making kimchi for winter is also a community activity. This shows how food can unite families and neighbors together.',
  ],
  cards: [
    {
      title: 'Traditional Earthenware Jars',
      caption: 'Breathable clay jars arranged outdoors to age sauces and kimchi through the seasons.',
      image: asset('images/ferment-jars.jpg'),
      alt: 'Rows of traditional brown Korean earthenware fermentation jars resting on a stone terrace',
    },
    {
      title: 'Kimchi Fermentation',
      caption: 'Salted, seasoned vegetables evolve in flavor as beneficial fermentation develops.',
      image: asset('images/ferment-kimchi.jpg'),
      alt: 'Freshly prepared napa cabbage kimchi coated in red chili seasoning ready for fermentation',
    },
    {
      title: 'Doenjang Soybean Paste',
      caption: 'Rich, earthy fermented soybean paste forming the savory foundation of soups and stews.',
      image: asset('images/ferment-doenjang.jpg'),
      alt: 'Thick rustic Korean doenjang fermented soybean paste served on a wooden dish',
    },
    {
      title: 'Gochujang, Ganjang, and Doenjang',
      caption: 'The core trio of fermented Korean seasonings balancing heat, sweetness, and depth.',
      image: asset('images/ferment-jang.jpg'),
      alt: 'Korean fermented seasonings including red gochujang chili paste, dark ganjang soy sauce, and doenjang paste with dried chilies and soybeans',
    },
  ],
};

export const SOCIAL_TRADITIONS_DATA = {
  intro:
    'Food is an important part of family life and special occasions in Korea. Certain dishes are prepared for holidays, weddings, birthdays, and family events. Sharing food is a way to show care and respect.',
  closingQuote:
    "Korean food is not just about taste. It's also about memory, family, respect and community.",
  cards: [
    {
      id: 'tteokguk',
      badge: 'New Year Tradition',
      title: 'Lunar New Year and Tteokguk',
      text: 'During Lunar New Year, families eat tteokguk (a soup consisting of sliced rice cakes). The rice cakes are typically white and oval. Eating the soup is part of the tradition of welcoming in the new year and of growing older.',
      image: asset('images/tradition-tteokguk.jpg'),
      alt: 'Bowl of Lunar New Year tteokguk soup with white oval rice cake slices, beef, and shredded egg garnish',
    },
    {
      id: 'songpyeon',
      badge: 'Harvest Holiday',
      title: 'Chuseok and Songpyeon',
      text: 'During Chuseok, the major harvest holiday, families make songpyeon. These are small, half-moon-shaped rice cakes filled with ingredients like sesame seeds, beans, and chestnuts. Families often make them together as part of the Chuseok celebrations.',
      image: asset('images/tradition-songpyeon.jpg'),
      alt: 'Lacquer tray filled with green, white, and pink half-moon shaped songpyeon rice cakes garnished with pine needles',
    },
    {
      id: 'kimjang',
      badge: 'UNESCO Cultural Heritage',
      title: 'Kimjang and Kimchi Preparation',
      text: 'Kimjang is another important tradition, involving the making and preparation of large amounts of kimchi for the colder months. Families and neighbors often gather to make kimchi, share a meal, and give some away to others. Kimjang is a key part of Korean cultural heritage and is recognized by UNESCO.',
      image: asset('images/tradition-kimjang.jpg'),
      alt: 'Outdoor courtyard table laid out with salted napa cabbages, chili flakes, garlic, and bowls for communal winter kimjang preparation',
    },
  ],
};

export const REGIONAL_DATA = {
  intro:
    'Korean food varies across the country. Distinct regional styles have developed based on local climate, geography, and available ingredients.',
  closing:
    'These regional differences make Korean food varied and interesting. The ingredients and flavours frequently reflect the environment where people live.',
  regions: [
    {
      id: 'seoul',
      name: 'Seoul',
      tag: 'Capital & Royal Heritage',
      signatureExamples: 'Mildly seasoned royal and upper-class dishes',
      text: "Seoul has long been Korea's capital. Its traditional cuisine reflects royal and upper-class tastes, with dishes that are usually mildly seasoned and made with high-quality ingredients.",
      image: asset('images/region-seoul.jpg'),
      alt: 'Traditional Korean royal dining room in Seoul displaying lacquered low tables set with brass tableware',
    },
    {
      id: 'jeolla',
      name: 'Jeolla Province',
      tag: 'Fertile Plains & Sea',
      signatureExamples: 'Multi-course spreads & Jeonju bibimbap',
      text: "Jeolla is a province famous for its multi-course meals. With such fertile farmland and access to the sea you've got a wide variety of vegetables, seafood and seasonings to work with. Jeonju bibimbap is one of the dishes that's particularly well known.",
      image: asset('images/region-jeolla.jpg'),
      alt: 'Traditional tiled rooftops of Jeonju Hanok Village in Jeolla Province, celebrated for rich Korean gastronomy',
    },
    {
      id: 'gyeongsang',
      name: 'Gyeongsang Province',
      tag: 'Southeastern Coast',
      signatureExamples: 'Jinju & Tongyeong rice and seafood dishes',
      text: 'Gyeongsang, in the southeast, is known for dishes with stronger, saltier flavors. Seafood, garlic, and chili are common ingredients. Cities like Jinju and Tongyeong have their own versions of rice and seafood dishes.',
      image: asset('images/region-gyeongsang.jpg'),
      alt: 'Fresh coastal seafood on display at Jagalchi Market in southeastern Gyeongsang region',
    },
    {
      id: 'gangwon',
      name: 'Gangwon Province',
      tag: 'Mountains & Cool Climate',
      signatureExamples: 'Potatoes, corn, buckwheat & wild vegetables',
      text: 'Gangwon has lots of mountains and a cooler climate so the staple foods are potatoes, corn, buckwheat and wild vegetables.',
      image: asset('images/region-gangwon.jpg'),
      alt: 'Chilled bowl of Gangwon buckwheat noodles topped with spicy sauce, seaweed, radish, and egg',
    },
    {
      id: 'jeju',
      name: 'Jeju Island',
      tag: 'Volcanic Island Coast',
      signatureExamples: 'Seafood, seaweed, barley & millet',
      text: "Jeju is quite different in its food as it's ringed by the sea and has its own local environment with seafood, seaweed, barley and millet being the traditional foods.",
      image: asset('images/region-jeju.jpg'),
      alt: 'Traditional Jeju Island abalone porridge garnished with sea greens and sesame in a stoneware bowl',
    },
  ],
};

export const MODERN_CULTURE_DATA = {
  paragraphs: [
    'Korean eating habits have changed as cities have grown and life has become busier. In the past, many families cooked and ate together at home. Now, people often eat at restaurants, buy ready-made meals, or order food through apps.',
    'Convenience stores are a major part of modern food culture. They offer quick meals like rice bowls, instant noodles, and sandwiches. Many people who live alone or have busy lives often get meals from convenience stores.',
    'Eating alone is becoming more common, especially for those living by themselves, and some restaurants now offer single-serve meals. Still, eating with family and friends remains important to many people.',
    "You can order all sorts of Korean and international food via your mobile phone which is very convenient. It's of course a bit of a concern in terms of the packaging waste and the impact on healthy eating.",
    'Modern Korean food culture blends old and new. Traditional dishes are still popular, but the ways people buy, cook, and eat food are constantly changing.',
  ],
  photos: [
    {
      title: 'Convenience Store Meals',
      caption: 'Ready-made boxed rice meals, noodles, and quick dishes tailored for busy urban routines.',
      image: asset('images/modern-convenience.jpg'),
      alt: 'Assortment of six Korean convenience store ready-made boxed meals containing rice, meat, kimchi, and side dishes',
    },
    {
      title: 'Urban Markets and Quick Dining',
      caption: 'Bustling markets and city eateries serve classic dishes alongside rapid modern service.',
      image: asset('images/modern-market.jpg'),
      alt: 'Lively evening aisle of Gwangjang Market in Seoul lined with illuminated food stalls and diners',
    },
    {
      title: 'Restaurants and Eating Together',
      caption: 'Sharing barbecue and stews at restaurants keeps communal dining alive in modern cities.',
      image: asset('images/modern-dining.jpg'),
      alt: 'Friends and diners gathered inside a lively Korean barbecue restaurant in Seoul with tabletop grills and side dishes',
    },
  ],
};

export const GLOBAL_INFLUENCE_DATA = {
  paragraphs: [
    'Korean food has become much more popular overseas. Kimchi, Korean BBQ, bibimbap, and tteokbokki can be found in many countries. Korean restaurants are now common worldwide, and some Korean food products are sold in international supermarkets.',
    'Korean entertainment has played a big role in introducing Korean food to international audiences. Characters in Korean dramas and films are often shown eating at restaurants or at home. K-pop artists and online content creators also showcase Korean food and snacks. Many videos feature people eating, cooking, and reviewing Korean food, which has encouraged more people to try it.',
    "Social media has made it far easier for people to find out about Korean food. If you're watching a video on tteokbokki or Korean BBQ you may well end up wanting to go to a Korean restaurant or try and cook it yourself.",
    'Korean food often changes when introduced to other countries. Restaurants may adjust the spiciness or use local ingredients to suit local tastes, even if this means changing the original recipes and methods. However, traditional recipes and methods remain important.',
  ],
  photos: [
    {
      title: 'Korean Dining Districts Abroad',
      caption: 'Vibrant Koreatowns bring Korean barbecue, noodle houses, and late-night dining to global cities.',
      image: asset('images/global-koreatown.jpg'),
      alt: 'Illuminated Korean restaurant signs along Manhattan Koreatown at night in New York City',
    },
    {
      title: 'Korean Restaurants Worldwide',
      caption: 'Classic dishes like stone-pot bibimbap and banchan are enjoyed on international dining tables.',
      image: asset('images/global-paris.jpg'),
      alt: 'Hot stone pot bibimbap with side dishes and chili paste served at a Korean restaurant in Paris',
    },
    {
      title: 'International Popularity',
      caption: 'K-dramas, K-pop, and food videos have turned Korean dishes into worldwide favorites.',
      image: asset('images/global-chicken.jpg'),
      alt: 'Crispy glazed Korean-style fried chicken platter symbolizing global appeal of Korean cuisine',
    },
  ],
};

export const GALLERY_ITEMS = [
  {
    id: 'galbi',
    title: 'Grilled Galbi',
    subtitle: 'Marinated short ribs cooked over glowing heat',
    image: asset('images/gallery-galbi.jpg'),
    alt: 'Korean marinated galbi beef ribs sizzling on a restaurant barbecue grill',
  },
  {
    id: 'pajeon',
    title: 'Savory Pajeon',
    subtitle: 'Crisp green onion pancake often shared on rainy days',
    image: asset('images/gallery-pajeon.jpg'),
    alt: 'Golden pan-fried Korean pajeon savory pancake packed with green onions and seafood',
  },
  {
    id: 'gimbap',
    title: 'Sliced Gimbap',
    subtitle: 'Seasoned rice and colorful fillings rolled in dried seaweed',
    image: asset('images/gallery-gimbap.jpg'),
    alt: 'Neatly sliced rolls of Korean gimbap filled with vegetables, egg, and seasoned rice',
  },
  {
    id: 'hoe',
    title: 'Coastal Hoe',
    subtitle: 'Fresh sliced raw fish celebrating Korea’s surrounding seas',
    image: asset('images/gallery-hoe.jpg'),
    alt: 'Platter of fresh Korean coastal sliced raw fish served with herbs and garnishes',
  },
  {
    id: 'muguk',
    title: 'Beef Radish Soup',
    subtitle: 'Clear, comforting everyday broth served alongside rice',
    image: asset('images/gallery-guk.jpg'),
    alt: 'Clear bowl of traditional Korean beef and radish soup garnished with chopped scallions',
  },
  {
    id: 'jeon',
    title: 'Market Jeon Platter',
    subtitle: 'Assorted pan-fried delicacies from traditional Seoul markets',
    image: asset('images/gallery-jeon.jpg'),
    alt: 'Assorted golden pan-fried Korean jeon dishes displayed at Gwangjang Market in Seoul',
  },
];

export const CONCLUSION_PARAGRAPHS = [
  'Korean food has changed over time due to history, geography, family traditions, and social changes. Rice, vegetables, soup, side dishes, and seasonings are still key parts of a Korean meal. There is a wide variety of foods, including kimchi, bibimbap, bulgogi, samgyeopsal, samgyetang, japchae, and tteokbokki.',
  'Food is also an important way for people to spend time together. Holiday foods, family meals, and making kimchi all show the connection between food and community. At the same time, delivery services, convenience stores, and growing interest in international food are changing eating habits.',
  "Korean food is memorable because it's so full of different flavours and is so much a part of daily life and tradition. With Korean food becoming so much more popular around the world, it's absolutely vital that we embrace the new as well as keep the traditional dishes and foodways alive.",
];

export const REFERENCES = [
  {
    citation:
      "Cha, S.-S., & Lee, M.-H. (2025). Representations of Korean food in Hallyu media and international tourists' food experiences: A systematic review. The Korean Journal of Food & Health Convergence, 11(3), 9–16.",
    url: 'https://doi.org/10.13106/kjfhc.2025.vol11.no3.9',
  },
  {
    citation:
      'Cha, Y.-S. (2023). Jeonju declaration on Korean-food: Creating value and sustainability. Journal of Ethnic Foods, 10(1), Article 24.',
    url: 'https://doi.org/10.1186/s42779-023-00174-7',
  },
  {
    citation:
      'Chae, W., Ju, Y. J., Shin, J., Jang, S.-I., & Park, E.-C. (2018). Association between eating behaviour and diet quality: Eating alone vs. eating with others. Nutrition Journal, 17(1), Article 117.',
    url: 'https://doi.org/10.1186/s12937-018-0424-0',
  },
  {
    citation:
      'Choi, S.-W. (2023). A journey to explore the health properties of traditional Korean diet: A commentary. Journal of Ethnic Foods, 10(1), Article 9.',
    url: 'https://doi.org/10.1186/s42779-023-00172-9',
  },
  {
    citation:
      'Ha, S. (2015). 조선시대 추석의 가례(家禮) 사명일 전통과 명절론 [Tradition of 4 great days of family ritual in Chuseok and its theory of holiday in Chosun period]. Korean Journal of Folk Studies, 36, 107–129.',
    url: 'https://doi.org/10.35638/kjfs..36.201506.004',
  },
  {
    citation:
      'Jang, E., Ko, E., Sim, J., Jeong, M., & Park, S. (2024). Mukbang media: Correlations with the dietary behavior of children and adolescents in Korea. Nutrition Research and Practice, 18(5), 674–686.',
    url: 'https://doi.org/10.4162/nrp.2024.18.5.674',
  },
  {
    citation:
      'Jung, S.-J., & Shin, D.-H. (2024). Gochujang, a Korean traditional fermented soybean product: History, preparation and functionality. Journal of Ethnic Foods, 11(1), Article 43.',
    url: 'https://doi.org/10.1186/s42779-024-00258-y',
  },
  {
    citation:
      'Kim, S.-H., Ko, J., & Kwon, D. Y. (2023). Jang, Korean fermented soybean product, the result of endeavors of ancients for the best taste of Korean diet. Journal of Ethnic Foods, 10(1), Article 33.',
    url: 'https://doi.org/10.1186/s42779-023-00183-6',
  },
  {
    citation:
      'Kim, S.-H., Kwon, D. Y., & Shin, D. (2020). Namul, the driving force behind health and high vegetable consumption in Korea. Journal of Ethnic Foods, 7(1), Article 15.',
    url: 'https://doi.org/10.1186/s42779-019-0026-2',
  },
  {
    citation:
      'Kim, Y. (2018). 추석 대표 음식으로서 송편의 발달 배경 [A study on the developmental background of songpyeon as a representative food of Chuseok]. Journal of Humanities, Seoul National University, 75(2), 185–223.',
    url: 'https://doi.org/10.17326/jhsnu.75.2.201805.185',
  },
  {
    citation:
      'Kwon, D. Y., Kim, S.-H., Chung, K. R., Daily, J. W., & Park, S. (2023). Science and philosophy of Korea traditional foods (K-food). Journal of Ethnic Foods, 10(1), Article 26.',
    url: 'https://doi.org/10.1186/s42779-023-00194-3',
  },
  {
    citation:
      'Lee, C.-H. (2022). Korean food and foodways: The root of health functional food. Springer Nature Singapore.',
    url: 'https://doi.org/10.1007/978-981-19-0023-5',
  },
  {
    citation:
      'Lee, C. H., & Ko, Y. J. (2021). A new process on the basic formula of kimchi: Derived kimchi from a combination of yangnyeom (kimchi sauce) and vegetables. Journal of Ethnic Foods, 8(1), Article 34.',
    url: 'https://doi.org/10.1186/s42779-021-00110-7',
  },
  {
    citation:
      'Lee, C. H., Ko, Y. J., Kwon, Y. M., Song, M. J., & Park, C. L. (2026). Kimchi as Korean fermented-food heritage in everyday meal practices: A qualitative focus group study in the USA and the UK. Journal of Ethnic Foods, 13(1), Article 38.',
    url: 'https://doi.org/10.1186/s42779-026-00339-0',
  },
  {
    citation:
      'Lee, K. A. (2013). 1600년대~1960년대 조리서에 수록된 잡채의 문헌고찰 [Review on japchae in cook books published during 1600s–1960s]. Korean Journal of Food and Cookery Science, 29(4), 377–385.',
    url: 'https://doi.org/10.9724/kfcs.2013.29.4.377',
  },
  {
    citation:
      'Lee, K.-J., & Cho, M. S. (2013). The evolution of bulgogi over the past 100 years. Korea Journal, 53(4), 168–194.',
    url: 'https://doi.org/10.25024/kj.2013.53.4.168',
  },
  {
    citation:
      'Lee, M.-J., Popkin, B. M., & Kim, S. (2002). The unique aspects of the nutrition transition in South Korea: The retention of healthful elements in their traditional diet. Public Health Nutrition, 5(1a), 197–203.',
    url: 'https://doi.org/10.1079/phn2001294',
  },
  {
    citation:
      'Ministry of Culture, Sports and Tourism. (2024). Songpyeon: The crescent-shaped soul of Korean culture.',
    url: 'https://www.mcst.go.kr/english/policy/kocis/newsView.jsp?pSeq=266',
  },
  {
    citation:
      'Mun, E.-G., Lee, Y.-E., & Cha, Y.-S. (2023). The globalization of bibimbap: Focusing on the diversity of modernization of bibimbap. Journal of Ethnic Foods, 10(1), Article 39.',
    url: 'https://doi.org/10.1186/s42779-023-00195-2',
  },
  {
    citation:
      'National Folk Museum of Korea. (n.d.). Cylinder-shaped rice cake. Encyclopedia of Korean Folk Culture.',
    url: 'https://folkency.nfm.go.kr/en/topic/detail/3076',
  },
  {
    citation:
      'National Geographic Information Institute. (n.d.). Food and culture. The National Atlas of Korea.',
    url: 'https://nationalatlas.ngii.go.kr/pages/page_893.php',
  },
  {
    citation:
      'Noh, Y. (2023, February 6). Tteokbokki: A "peoples\' snack" making waves around the world. Korean Food Promotion Institute.',
    url: 'https://www.hansik.or.kr/magazines/list/magazineDetail/70/3520?menuSn=',
  },
  {
    citation:
      'Oktay, S., & Ekinci, E. K. (2019). Medicinal food understanding in Korean gastronomic culture. Journal of Ethnic Foods, 6(1), Article 4.',
    url: 'https://doi.org/10.1186/s42779-019-0003-9',
  },
  {
    citation:
      'Patra, J. K., Das, G., Paramithiotis, S., & Shin, H.-S. (2016). Kimchi and other widely consumed traditional fermented foods of Korea: A review. Frontiers in Microbiology, 7, Article 1493.',
    url: 'https://doi.org/10.3389/fmicb.2016.01493',
  },
  {
    citation:
      "Rha, J.-Y., Nam, Y., Yoon, J., & Lee, B. (2023). Korean consumers' use and concerns about food delivery service. Nutrition Research and Practice, 17(3), 583–596.",
    url: 'https://doi.org/10.4162/nrp.2023.17.3.583',
  },
  {
    citation:
      'Surya, R., & Lee, A. G.-Y. (2022). Exploring the philosophical values of kimchi and kimjang culture. Journal of Ethnic Foods, 9(1), Article 20.',
    url: 'https://doi.org/10.1186/s42779-022-00136-5',
  },
  {
    citation:
      'Surya, R., & Nugroho, D. (2023). Kimchi throughout millennia: A narrative review on the early and modern history of kimchi. Journal of Ethnic Foods, 10(1), Article 5.',
    url: 'https://doi.org/10.1186/s42779-023-00171-w',
  },
  {
    citation:
      'UNESCO. (2013). Kimjang, making and sharing kimchi in the Republic of Korea. Intangible Cultural Heritage.',
    url: 'https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881',
  },
  {
    citation:
      'UNESCO. (2024). Knowledge, beliefs and practices related to jang making in the Republic of Korea. Intangible Cultural Heritage.',
    url: 'https://ich.unesco.org/en/RL/knowledge-beliefs-and-practices-related-to-jang-making-in-the-republic-of-korea-01975',
  },
];

export const QUIZ_QUESTIONS = [
  {
    question: 'What is Kimchi primarily made from?',
    options: [
      'Steamed rice and sesame oil',
      'Fermented napa cabbage or radish with seasonings',
      'Thinly sliced marinated beef',
      'Sweet potato starch glass noodles',
    ],
    answer: 'Fermented napa cabbage or radish with seasonings',
    explanation:
      'Kimchi is made by fermenting napa cabbage or radish with salt, garlic, ginger, and chili, creating a tangy, spicy, and salty flavor.',
  },
  {
    question: 'How is Bibimbap traditionally eaten?',
    options: [
      'Served course by course in separate bowls',
      'Grilled over a tabletop flame and wrapped in lettuce',
      'Mixed together thoroughly with sesame oil and red pepper paste before eating',
      'Simmered whole with ginseng and dates in summer',
    ],
    answer: 'Mixed together thoroughly with sesame oil and red pepper paste before eating',
    explanation:
      'Bibimbap combines rice, vegetables, an egg, and sometimes beef in one bowl, mixed with sesame oil and spicy red pepper paste before eating.',
  },
  {
    question: 'What is Samgyeopsal?',
    options: [
      'Grilled pork belly cooked at the table',
      'Half-moon-shaped rice cakes eaten during Chuseok',
      'Traditional fermented soybean paste',
      'Cold buckwheat noodles from Gangwon Province',
    ],
    answer: 'Grilled pork belly cooked at the table',
    explanation:
      'Samgyeopsal is grilled pork belly, typically cooked on a grill in the center of the table and wrapped in lettuce with garlic and sauces.',
  },
  {
    question: 'Which Korean soup is traditionally eaten during Lunar New Year to welcome the new year?',
    options: ['Samgyetang', 'Doenjang soup', 'Tteokguk', 'Kimchi stew'],
    answer: 'Tteokguk',
    explanation:
      'During Lunar New Year, families eat tteokguk, a soup made with white oval sliced rice cakes symbolizing welcoming the new year and growing older.',
  },
  {
    question: 'What is Kimjang, which is recognized by UNESCO as cultural heritage?',
    options: [
      'The royal dining etiquette of the Joseon Dynasty',
      'The community tradition of preparing large amounts of kimchi for winter',
      'The method of grilling marinated beef over charcoal',
      'The festival of shaping rice cakes during the autumn harvest',
    ],
    answer: 'The community tradition of preparing large amounts of kimchi for winter',
    explanation:
      'Kimjang brings families and neighbors together to prepare large quantities of kimchi for the colder months, share a meal, and give kimchi to others.',
  },
  {
    question: 'Which province is especially famous for multi-course meals and Jeonju bibimbap?',
    options: [
      'Gangwon Province',
      'Jeolla Province',
      'Jeju Island',
      'Gyeongsang Province',
    ],
    answer: 'Jeolla Province',
    explanation:
      'With fertile farmland and access to the sea, Jeolla Province is renowned for elaborate multi-course meals and Jeonju bibimbap.',
  },
  {
    question: 'What is Tteokbokki made of?',
    options: [
      'Chewy rice cakes cooked in a spicy sauce',
      'Fermented soybeans aged in earthenware jars',
      'Glass noodles tossed in soy sauce and sesame oil',
      'Whole young chicken stuffed with rice and ginseng',
    ],
    answer: 'Chewy rice cakes cooked in a spicy sauce',
    explanation:
      'Tteokbokki is a beloved street food made of chewy rice cakes simmered in a sweet, spicy, and slightly salty sauce, often with fish cakes and vegetables.',
  },
];
