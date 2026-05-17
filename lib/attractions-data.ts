export interface Attraction {
  id: string
  name: string
  tagline: string
  location: string
  region: string
  category: "national-park" | "cultural" | "physical-feature" | "adventure"
  bestTime: string
  groupSize: string
  heroImage: string
  images: { src: string; alt: string }[]
  historicalBackground: string
  charmingStory: string
  coordinates: { lat: number; lng: number }
  nearestAirport: string
  airportDistance: string
  driveTime: string
  highlights: string[]
}

export const attractions: Attraction[] = [
  // ========== NATIONAL PARKS & WILDLIFE ==========
  {
    id: "bwindi-impenetrable-forest",
    name: "Bwindi Impenetrable National Park",
    tagline: "Home of the Mountain Gorillas",
    location: "Southwestern Uganda",
    region: "Western",
    category: "national-park",
    bestTime: "June - September",
    groupSize: "8 people max per trek",
    heroImage: "/images/gorilla-1.jpg",
    images: [
      { src: "/images/gorilla-1.jpg", alt: "Majestic silverback mountain gorilla in Bwindi Forest" },
      { src: "/images/gorilla-2.jpg", alt: "Mother gorilla with baby in Uganda rainforest" },
      { src: "/images/gorilla-3.jpg", alt: "Mountain gorilla family group in natural habitat" },
    ],
    historicalBackground: `Bwindi Impenetrable National Park, a UNESCO World Heritage Site since 1994, spans 331 square kilometers of ancient rainforest in southwestern Uganda. The forest is estimated to be over 25,000 years old, making it one of the oldest and most biologically diverse forests in Africa.

The name "Bwindi" comes from the local word "Mubwindi," meaning "darkness" or "a place full of darkness" – a reference to the dense, impenetrable nature of the forest canopy. The park contains over 400 plant species, 120 mammals, 348 bird species, and most importantly, roughly half of the world's remaining mountain gorillas.

For centuries, the indigenous Batwa pygmies called this forest home, living in harmony with the gorillas. Their traditional knowledge and sustainable practices helped preserve this precious ecosystem for generations.`,
    charmingStory: `There is a legendary tale among the local Bakiga people about why the mountain gorillas stay in Bwindi. Long ago, it is said that a young gorilla saved a Bakiga chief's daughter who had gotten lost in the forest. The grateful chief declared that the forest would forever be a sanctuary for the gorillas.

To this day, locals speak of a special bond between humans and gorillas in this region. Rangers often share stories of gorillas showing curiosity and gentleness toward human visitors, as if honoring that ancient pact.`,
    coordinates: { lat: -1.0434, lng: 29.6822 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "480 km",
    driveTime: "8-9 hours",
    highlights: ["Gorilla Trekking", "Bird Watching", "Batwa Trail Experience", "Nature Walks"],
  },
  {
    id: "murchison-falls",
    name: "Murchison Falls National Park",
    tagline: "The World's Most Powerful Waterfall",
    location: "Northwestern Uganda",
    region: "Northern",
    category: "national-park",
    bestTime: "December - February",
    groupSize: "Unlimited",
    heroImage: "/images/murchison-falls.jpg",
    images: [
      { src: "/images/murchison-falls.jpg", alt: "Murchison Falls cascading through narrow gorge" },
      { src: "/images/hero-uganda.jpg", alt: "Wildlife in Murchison Falls National Park" },
      { src: "/images/queen-elizabeth.jpg", alt: "Savanna landscape in Uganda" },
    ],
    historicalBackground: `Murchison Falls National Park is Uganda's largest and oldest conservation area, established in 1952. The park spans 3,893 square kilometers and is bisected by the Victoria Nile, which plunges 43 meters through a narrow 7-meter gorge to create the spectacular Murchison Falls.

The falls were named by explorer Samuel Baker in 1864 after Sir Roderick Murchison, then president of the Royal Geographical Society. The park is home to 76 mammal species including elephants, giraffes, buffaloes, lions, leopards, and the rare Rothschild's giraffe.

The park also hosts over 450 bird species, making it a premier birding destination. The delta where the Nile enters Lake Albert is particularly rich in birdlife and crocodiles.`,
    charmingStory: `Local legend tells of a mighty spirit that lives within the falls, whose roar can be heard for miles. The Acholi people believed that the spirit protected the land and its creatures. Fishermen would make offerings before crossing the river, asking for safe passage.

Today, visitors often describe a profound sense of awe standing at the top of the falls, feeling the ground tremble beneath their feet as millions of liters of water thunder through the narrow gap every second.`,
    coordinates: { lat: 2.2833, lng: 31.6833 },
    nearestAirport: "Pakuba Airstrip",
    airportDistance: "Direct charter flights",
    driveTime: "4-5 hours from Kampala",
    highlights: ["Boat Safari to Falls", "Game Drives", "Chimpanzee Tracking", "Sport Fishing"],
  },
  {
    id: "queen-elizabeth",
    name: "Queen Elizabeth National Park",
    tagline: "Africa's Most Diverse Park",
    location: "Western Uganda",
    region: "Western",
    category: "national-park",
    bestTime: "June - September",
    groupSize: "Flexible",
    heroImage: "/images/queen-elizabeth.jpg",
    images: [
      { src: "/images/queen-elizabeth.jpg", alt: "Queen Elizabeth National Park savanna" },
      { src: "/images/hero-uganda.jpg", alt: "Elephants in Queen Elizabeth Park" },
      { src: "/images/kibale-forest.jpg", alt: "Forest area of the park" },
    ],
    historicalBackground: `Queen Elizabeth National Park, originally known as Kazinga National Park, was established in 1952 and renamed in 1954 to commemorate the visit of Queen Elizabeth II. Spanning 1,978 square kilometers, it is Uganda's most visited park.

The park is renowned for its incredible biodiversity, including 95 mammal species and over 600 bird species – more than any other East African park. The famous tree-climbing lions of the Ishasha sector are a unique attraction found in very few places worldwide.

The Kazinga Channel, connecting Lakes Edward and George, hosts one of the world's largest concentrations of hippos and provides spectacular boat safari opportunities.`,
    charmingStory: `The tree-climbing lions of Ishasha have puzzled scientists for decades. Local Basongora herders tell of a time when the lions learned to climb trees to escape the biting flies in the grass below. Another tale suggests they learned from leopards who shared the territory.

Rangers speak of finding entire prides draped across fig tree branches, their tails hanging lazily in the afternoon heat – a sight so surreal it seems almost painted.`,
    coordinates: { lat: -0.2167, lng: 30.0 },
    nearestAirport: "Kasese Airstrip",
    airportDistance: "25 km",
    driveTime: "6-7 hours from Kampala",
    highlights: ["Tree-Climbing Lions", "Kazinga Channel Cruise", "Chimp Tracking", "Crater Lakes"],
  },
  {
    id: "kibale-forest",
    name: "Kibale Forest National Park",
    tagline: "Primate Capital of the World",
    location: "Western Uganda",
    region: "Western",
    category: "national-park",
    bestTime: "June - September",
    groupSize: "6 people max per trek",
    heroImage: "/images/kibale-forest.jpg",
    images: [
      { src: "/images/kibale-forest.jpg", alt: "Chimpanzee in Kibale Forest" },
      { src: "/images/gorilla-3.jpg", alt: "Forest primates" },
      { src: "/images/queen-elizabeth.jpg", alt: "Surrounding landscapes" },
    ],
    historicalBackground: `Kibale Forest National Park, established in 1993, protects 795 square kilometers of some of the most beautiful tropical rainforest in Uganda. The park contains one of the highest diversities and concentrations of primates found anywhere in Africa.

With 13 primate species including over 1,500 chimpanzees, Kibale offers the best chimpanzee tracking experience in East Africa. The habituated chimp communities allow for intimate encounters with our closest relatives, sharing 98% of our DNA.

The forest also shelters rare species like the L'Hoest's monkey, red colobus, and the elusive forest elephant. The Bigodi Wetland Sanctuary on the park's edge provides excellent bird watching opportunities.`,
    charmingStory: `Researchers tell of a legendary chimp named Kanywara, who was one of the first to be habituated in the 1980s. He became known for his intelligence and was observed using sophisticated tools and teaching younger chimps.

Local guides still speak of Kanywara's lineage, pointing out his descendants who now lead their own communities. They say that chimps here have an unusual comfort around humans, a legacy of decades of patient habituation work.`,
    coordinates: { lat: 0.4833, lng: 30.3667 },
    nearestAirport: "Kasese Airstrip",
    airportDistance: "68 km",
    driveTime: "5-6 hours from Kampala",
    highlights: ["Chimpanzee Tracking", "Primate Walks", "Bigodi Wetland", "Night Forest Walks"],
  },
  {
    id: "kidepo-valley",
    name: "Kidepo Valley National Park",
    tagline: "Africa's True Wilderness",
    location: "Northeastern Uganda",
    region: "Northern",
    category: "national-park",
    bestTime: "December - March",
    groupSize: "Flexible",
    heroImage: "/images/kidepo-valley.jpg",
    images: [
      { src: "/images/kidepo-valley.jpg", alt: "Kidepo Valley golden savanna" },
      { src: "/images/queen-elizabeth.jpg", alt: "African wildlife" },
      { src: "/images/hero-uganda.jpg", alt: "Savanna landscape" },
    ],
    historicalBackground: `Kidepo Valley National Park, covering 1,442 square kilometers in Uganda's remote northeastern corner, is considered one of Africa's finest wilderness areas. Established in 1962, it borders South Sudan and Kenya.

The park is home to 77 mammal species, many found nowhere else in Uganda, including cheetahs, striped hyenas, bat-eared foxes, and ostriches. The rugged semi-arid landscape of Narus and Kidepo Valleys contrasts with the forested Mount Morungole.

The indigenous Karamojong and IK people maintain their traditional semi-nomadic lifestyle in and around the park, offering visitors authentic cultural experiences. The IK, in particular, are one of the world's most endangered ethnic groups.`,
    charmingStory: `The IK people, who call themselves the Mountain People, believe they descended from a sacred mountain spirit. Despite facing immense challenges including famine and displacement, they have maintained their ancient language and customs.

Elders tell of a time when elephants and IK lived as neighbors, respecting each other's territory. They say the elephants taught them to find water during droughts, and in return, the IK never hunted them. This bond of mutual respect continues today.`,
    coordinates: { lat: 3.9, lng: 33.8667 },
    nearestAirport: "Lomej Airstrip",
    airportDistance: "Direct charter flights",
    driveTime: "10-12 hours from Kampala",
    highlights: ["Game Drives", "IK Cultural Visit", "Hot Springs", "Mountain Hiking", "Night Drives"],
  },
  {
    id: "lake-mburo",
    name: "Lake Mburo National Park",
    tagline: "Gateway to the West",
    location: "Western Uganda",
    region: "Western",
    category: "national-park",
    bestTime: "Year-round",
    groupSize: "Flexible",
    heroImage: "/images/lake-mburo.jpg",
    images: [
      { src: "/images/lake-mburo.jpg", alt: "Lake Mburo with wildlife" },
      { src: "/images/queen-elizabeth.jpg", alt: "Savanna landscape" },
      { src: "/images/hero-uganda.jpg", alt: "Wildlife scenes" },
    ],
    historicalBackground: `Lake Mburo National Park is Uganda's smallest savanna national park at 370 square kilometers, but it packs a remarkable diversity within its boundaries. Established in 1983, the park contains five lakes and is home to Uganda's only population of impalas and elands.

The park features a unique landscape of rolling hills, acacia woodland, and papyrus swamps. Lake Mburo is one of 14 lakes in the region formed in an ancient river valley. The area was once a prime hunting ground for the Bahima pastoralists.

Unlike other parks, Lake Mburo allows activities like horseback riding and walking safaris, offering intimate wildlife encounters. The park is also an important stopover between Kampala and the western parks.`,
    charmingStory: `The lake is named after a legendary figure called Mburo. According to Bahima oral tradition, Mburo was warned by his brother Kigarama of an impending flood. Mburo ignored the warning and was swept away by the waters that formed the lake.

Local elders say that on quiet nights, you can still hear Mburo calling from beneath the waters. The story serves as a reminder to heed good advice – a lesson visitors often reflect upon during peaceful boat rides on the lake.`,
    coordinates: { lat: -0.6333, lng: 30.95 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "230 km",
    driveTime: "3-4 hours from Kampala",
    highlights: ["Horseback Safari", "Walking Safari", "Boat Cruise", "Night Game Drive", "Bird Watching"],
  },
  {
    id: "semuliki",
    name: "Semuliki National Park",
    tagline: "Uganda's True Tropical Rainforest",
    location: "Western Uganda",
    region: "Western",
    category: "national-park",
    bestTime: "June - September",
    groupSize: "Flexible",
    heroImage: "/images/semuliki.jpg",
    images: [
      { src: "/images/semuliki.jpg", alt: "Semuliki hot springs" },
      { src: "/images/kibale-forest.jpg", alt: "Rainforest scenery" },
      { src: "/images/crater-lakes.jpg", alt: "Nearby attractions" },
    ],
    historicalBackground: `Semuliki National Park, established in 1993, protects the eastern extension of the great Ituri Forest of the Congo Basin. At 220 square kilometers, it is Uganda's only lowland tropical rainforest, with flora and fauna found nowhere else in East Africa.

The park features the famous Sempaya Hot Springs – two geothermal features where the male spring "Bitente" reaches 103°C and the female spring "Nyasimbi" reaches 12 meters in height. The Batwa people have lived here for millennia.

Over 60% of bird species found here are not found elsewhere in East Africa, making it a unique birding destination. The forest also harbors eight primate species, forest elephants, and the rare pygmy hippopotamus.`,
    charmingStory: `The Batwa tell of how the hot springs were created by two ancient lovers. Nyasimbi, a beautiful woman, was forbidden from marrying Bitente, a poor hunter. In their grief, they threw themselves into the earth, and their eternal love creates the springs that bear their names.

Visitors are encouraged to bring eggs to cook in the boiling waters – a local tradition that's said to bring good luck in love. The springs remain sacred to the Batwa people.`,
    coordinates: { lat: 0.85, lng: 30.0333 },
    nearestAirport: "Kasese Airstrip",
    airportDistance: "80 km",
    driveTime: "6 hours from Kampala",
    highlights: ["Sempaya Hot Springs", "Primate Tracking", "Bird Watching", "Batwa Cultural Experience"],
  },

  // ========== CENTRAL REGION CULTURAL SITES ==========
  {
    id: "uganda-martyrs-shrine",
    name: "Uganda Martyrs Shrine Namugongo",
    tagline: "Sacred Ground of Faith and Sacrifice",
    location: "Namugongo, Wakiso District",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round (June 3rd for Martyrs Day)",
    groupSize: "Unlimited",
    heroImage: "/images/uganda-martyrs.jpg",
    images: [
      { src: "/images/uganda-martyrs.jpg", alt: "Uganda Martyrs Basilica at Namugongo" },
      { src: "/images/kasubi-tombs.jpg", alt: "Cultural heritage sites" },
      { src: "/images/uganda-museum.jpg", alt: "Historical Uganda" },
    ],
    historicalBackground: `The Uganda Martyrs Shrine at Namugongo commemorates the 22 Catholic and 23 Anglican martyrs who were executed between 1885 and 1887 on the orders of Kabaka Mwanga II of Buganda. These young men, mostly pages at the royal court, refused to renounce their Christian faith.

The Catholic Basilica, designed to resemble a traditional Baganda hut, was completed in 1975 and blessed by Pope Paul VI. The architectural masterpiece combines African and Christian elements, symbolizing the inculturation of faith.

Every year on June 3rd, millions of pilgrims from across Africa and the world gather here for the Martyrs Day celebration, making it one of the largest religious gatherings in Africa. Pope Francis visited in 2015, drawing over 3 million people.`,
    charmingStory: `Among the martyrs was Charles Lwanga, the leader who strengthened the faith of his companions. When told he would be burned alive, he reportedly said, "You are burning me, but it is as if you are pouring water on my body."

Local guides tell of miraculous healings at the site and of pilgrims who walk hundreds of kilometers barefoot as an act of faith. The martyrs' courage continues to inspire believers worldwide, and their legacy has shaped Uganda's religious landscape.`,
    coordinates: { lat: 0.3897, lng: 32.6264 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "35 km",
    driveTime: "45 minutes from Kampala",
    highlights: ["Basilica Tour", "Martyrs Museum", "Pilgrimage Walks", "Anglican Shrine Visit", "Prayer Gardens"],
  },
  {
    id: "kasubi-royal-tombs",
    name: "Kasubi Royal Tombs",
    tagline: "Sacred Burial Ground of Buganda Kings",
    location: "Kasubi Hill, Kampala",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round",
    groupSize: "Guided tours only",
    heroImage: "/images/kasubi-tombs.jpg",
    images: [
      { src: "/images/kasubi-tombs.jpg", alt: "Kasubi Royal Tombs traditional architecture" },
      { src: "/images/kabaka-palace.jpg", alt: "Buganda royal heritage" },
      { src: "/images/uganda-museum.jpg", alt: "Cultural artifacts" },
    ],
    historicalBackground: `The Kasubi Tombs, a UNESCO World Heritage Site since 2001, is the burial ground for four Kabakas (kings) of Buganda: Mutesa I, Mwanga II, Daudi Cwa II, and Mutesa II. The main building, Muzibu Azaala Mpanga, is one of the finest examples of traditional Ganda palace architecture.

Built originally in 1882 as Mutesa I's palace, it was converted into a royal burial ground after his death in 1884. The structure is made entirely of organic materials – poles, reeds, bark cloth, and thatch – without any nails or modern materials.

The site suffered a devastating fire in 2010 but has been meticulously rebuilt using traditional methods. It remains an active spiritual site where Baganda traditionalists perform rituals and ceremonies.`,
    charmingStory: `The tombs are protected by a group of widows of the deceased kings, who live on the grounds and maintain the sacred traditions. They believe the spirits of the kings still reside within, and certain areas can only be entered by royal descendants.

Visitors often report feeling a profound sense of presence within the tombs. The widows share stories of dreams where the kings provide guidance, and certain trees on the grounds are believed to be inhabited by protective spirits.`,
    coordinates: { lat: 0.3228, lng: 32.5519 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "40 km",
    driveTime: "30 minutes from Kampala center",
    highlights: ["Guided Cultural Tour", "Traditional Architecture", "Royal History", "Bark Cloth Making Demo"],
  },
  {
    id: "uganda-museum",
    name: "Uganda National Museum",
    tagline: "Gateway to Uganda's Rich Heritage",
    location: "Kira Road, Kampala",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/uganda-museum.jpg",
    images: [
      { src: "/images/uganda-museum.jpg", alt: "Uganda National Museum building" },
      { src: "/images/kasubi-tombs.jpg", alt: "Cultural heritage" },
      { src: "/images/ndere-centre.jpg", alt: "Traditional culture" },
    ],
    historicalBackground: `The Uganda National Museum, established in 1908, is the oldest museum in East Africa. It houses an impressive collection of ethnographic, natural history, and archaeological artifacts spanning Uganda's diverse cultural heritage.

The museum's collection includes traditional musical instruments, royal regalia from various kingdoms, traditional weapons, and ethnographic displays from over 50 ethnic groups. The paleontology section features fossils from sites like Napak and Moroto.

Notable exhibits include the traditional village reconstruction, showing authentic homesteads from different regions, and the independence collection documenting Uganda's journey to nationhood in 1962.`,
    charmingStory: `One of the museum's most treasured items is a set of royal drums from Bunyoro kingdom. According to legend, these drums were so sacred that only specific drummers could play them, and the rhythm could summon the spirits of past kings.

Museum guides tell of visitors who hear faint drumming late in the evening – perhaps the spirits ensuring their stories continue to be told. The drums remain a powerful symbol of Uganda's royal heritage and cultural continuity.`,
    coordinates: { lat: 0.3136, lng: 32.5856 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "40 km",
    driveTime: "20 minutes from Kampala center",
    highlights: ["Ethnographic Exhibits", "Archaeological Collection", "Traditional Village", "Musical Instruments", "Royal Regalia"],
  },
  {
    id: "kabaka-palace",
    name: "Kabaka's Palace (Lubiri)",
    tagline: "The Heart of Buganda Kingdom",
    location: "Mengo, Kampala",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round",
    groupSize: "Guided tours only",
    heroImage: "/images/kabaka-palace.jpg",
    images: [
      { src: "/images/kabaka-palace.jpg", alt: "Kabaka's Palace at Mengo" },
      { src: "/images/kasubi-tombs.jpg", alt: "Royal Buganda heritage" },
      { src: "/images/uganda-martyrs.jpg", alt: "Historical sites" },
    ],
    historicalBackground: `The Lubiri Palace, also known as the Kabaka's Palace, has been the official residence of the King of Buganda since 1885. Sitting on Mengo Hill, it was originally built by Kabaka Mwanga II and has witnessed some of Uganda's most significant historical events.

The palace compound covers 350 acres and includes the Bulange (parliament building), Twekobe (king's residence), and the infamous underground tunnel used during the 1966 crisis when Prime Minister Milton Obote attacked the palace.

The Idi Amin torture chambers, discovered beneath the palace grounds, serve as a somber reminder of Uganda's turbulent political history. Today, the palace is both a historical site and the working residence of the current Kabaka, Ronald Muwenda Mutebi II.`,
    charmingStory: `During the 1966 attack, Kabaka Mutesa II escaped through a secret tunnel that emerged outside the palace walls. Guards who remained behind fought bravely, and their sacrifice is still commemorated annually.

Palace guides share stories of the underground chambers where Amin's victims were held. Visitors often light candles in memory of those who suffered, and the site has become a place of reflection on Uganda's journey toward peace and reconciliation.`,
    coordinates: { lat: 0.3028, lng: 32.5556 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "42 km",
    driveTime: "25 minutes from Kampala center",
    highlights: ["Palace Tour", "Underground Tunnels", "Amin's Torture Chambers", "Royal Guard History", "Buganda Parliament"],
  },
  {
    id: "bahai-temple",
    name: "Bahai Temple (Mother Temple of Africa)",
    tagline: "Africa's Only Bahai House of Worship",
    location: "Kikaya Hill, Kampala",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/bahai-temple.jpg",
    images: [
      { src: "/images/bahai-temple.jpg", alt: "Bahai Temple dome on Kikaya Hill" },
      { src: "/images/uganda-museum.jpg", alt: "Kampala landmarks" },
      { src: "/images/entebbe-botanical.jpg", alt: "Peaceful surroundings" },
    ],
    historicalBackground: `The Bahai House of Worship, completed in 1961, is Africa's only Bahai temple and one of only eight in the world. Situated on Kikaya Hill, it offers panoramic views of Kampala and stands as a symbol of unity and peace.

The temple's distinctive dome rises 44 meters and features a unique design that incorporates African and universal architectural elements. The green-tiled roof represents the lush Ugandan landscape, while the nine entrances symbolize the Bahai principle that all religions lead to one God.

The surrounding gardens, maintained with meticulous care, provide a serene environment for meditation and prayer. The temple welcomes people of all faiths to pray and reflect in its sacred space.`,
    charmingStory: `When the temple was being built, local workers initially refused to work on the dome – they believed something so beautiful could only be built by divine intervention. The project manager gathered them for a meeting and explained that they were the divine instruments chosen for this sacred task.

Visitors often speak of feeling an overwhelming sense of peace upon entering the temple. Staff share stories of people from conflicting backgrounds finding common ground in the temple's gardens – embodying the Bahai message of unity.`,
    coordinates: { lat: 0.3536, lng: 32.5858 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "43 km",
    driveTime: "30 minutes from Kampala center",
    highlights: ["Temple Tour", "Meditation Gardens", "Panoramic Views", "Interfaith Experience", "Photography"],
  },
  {
    id: "ndere-cultural-centre",
    name: "Ndere Cultural Centre",
    tagline: "Uganda's Premier Cultural Experience",
    location: "Ntinda, Kampala",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round (Shows: Wed, Fri, Sun)",
    groupSize: "Unlimited",
    heroImage: "/images/ndere-centre.jpg",
    images: [
      { src: "/images/ndere-centre.jpg", alt: "Traditional dancers at Ndere Centre" },
      { src: "/images/uganda-museum.jpg", alt: "Cultural displays" },
      { src: "/images/kabaka-palace.jpg", alt: "Ugandan heritage" },
    ],
    historicalBackground: `Ndere Cultural Centre, founded by Stephen Rwangyezi in 1984, is Uganda's leading cultural institution dedicated to preserving and promoting the traditional music, dance, and culture of Uganda's 56 ethnic groups.

The center features a large open-air amphitheater where the world-famous Ndere Troupe performs spectacular shows combining traditional dances, music, and storytelling from across Uganda. Each performance tells the story of different communities.

Beyond performances, the center serves as a research and training institution, teaching young Ugandans their cultural heritage. The complex includes a restaurant serving traditional Ugandan cuisine, craft shops, and cultural exhibitions.`,
    charmingStory: `Founder Stephen Rwangyezi started the troupe with just seven dancers and a dream to unite Ugandans through culture. During the turbulent 1980s, when Uganda was divided by conflict, Ndere performances brought people together across tribal lines.

One legendary story tells of two former enemies who met at a Ndere show, recognized each other from a traditional dance they both knew, and reconciled on the spot. The center continues to be a place where Uganda's diversity is celebrated as its greatest strength.`,
    coordinates: { lat: 0.3539, lng: 32.6094 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "40 km",
    driveTime: "30 minutes from Kampala center",
    highlights: ["Cultural Performances", "Traditional Dances", "Local Cuisine", "Craft Shopping", "Cultural Workshops"],
  },
  {
    id: "entebbe-botanical-gardens",
    name: "Entebbe Botanical Gardens",
    tagline: "Tropical Paradise on Lake Victoria",
    location: "Entebbe",
    region: "Central",
    category: "cultural",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/entebbe-botanical.jpg",
    images: [
      { src: "/images/entebbe-botanical.jpg", alt: "Entebbe Botanical Gardens" },
      { src: "/images/lake-victoria.jpg", alt: "Lake Victoria shore" },
      { src: "/images/ssese-islands.jpg", alt: "Nearby attractions" },
    ],
    historicalBackground: `The Entebbe Botanical Gardens, established in 1898, cover 40 hectares along the shores of Lake Victoria. Originally created as a research center for indigenous and exotic plants, they are among the oldest botanical gardens in tropical Africa.

The gardens feature over 300 species of tropical trees, a collection of indigenous medicinal plants, and an impressive variety of exotic species. Several scenes from the original 1952 "African Queen" movie starring Humphrey Bogart and Katharine Hepburn were filmed here.

The site is also important for bird watching, with over 115 species recorded, and is home to a population of vervet monkeys and monitor lizards. The lakeside location provides stunning views and a cool, peaceful atmosphere.`,
    charmingStory: `During the filming of "African Queen," Katharine Hepburn reportedly fell in love with the gardens and spent her free time walking the trails. A particular tree where she used to sit is still pointed out by guides, though it's now quite old and surrounded by its offspring.

The resident monkeys have become something of local celebrities. Guides tell of one particularly bold monkey who regularly "welcomes" visitors by checking their bags for snacks – a tradition that apparently started in the 1960s.`,
    coordinates: { lat: 0.0644, lng: 32.4722 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "5 km",
    driveTime: "10 minutes from airport",
    highlights: ["Nature Walks", "Bird Watching", "Lake Victoria Beach", "Monkey Encounters", "Film Location Tours"],
  },

  // ========== PHYSICAL FEATURES ==========
  {
    id: "lake-victoria",
    name: "Lake Victoria",
    tagline: "Africa's Largest Lake",
    location: "Southern Uganda",
    region: "Central",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/lake-victoria.jpg",
    images: [
      { src: "/images/lake-victoria.jpg", alt: "Lake Victoria sunset" },
      { src: "/images/ssese-islands.jpg", alt: "Ssese Islands on Lake Victoria" },
      { src: "/images/source-of-nile.jpg", alt: "Where the Nile begins" },
    ],
    historicalBackground: `Lake Victoria, known locally as Nalubaale ("Mother of the Gods"), is Africa's largest lake and the world's second-largest freshwater lake by surface area at 68,800 square kilometers. It is shared by Uganda, Tanzania, and Kenya.

The lake was named by explorer John Hanning Speke in 1858 after Queen Victoria. However, it has been central to the lives of lakeside communities for thousands of years, supporting fishing, transport, and agriculture.

Lake Victoria is the primary source of the White Nile and supports a massive fishing industry. The lake contains over 200 species of fish, though the introduction of Nile perch has dramatically altered the ecosystem. The lake's islands, particularly the Ssese archipelago, are popular tourist destinations.`,
    charmingStory: `The Baganda believe that Lake Victoria was created by the god Mukasa, who still resides in its depths. Traditional fishermen would make offerings to Mukasa before expeditions, asking for good catches and safe passage.

One famous legend tells of a fisherman who saved a drowning princess. Mukasa, impressed by his bravery, granted him the ability to always know where the fish were. His descendants, the story goes, became the most successful fishing families on the lake.`,
    coordinates: { lat: 0.0, lng: 33.0 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "0 km (lakeside)",
    driveTime: "45 minutes from Kampala",
    highlights: ["Island Hopping", "Sport Fishing", "Beach Relaxation", "Boat Cruises", "Sunset Views"],
  },
  {
    id: "ssese-islands",
    name: "Ssese Islands",
    tagline: "Uganda's Tropical Island Paradise",
    location: "Lake Victoria",
    region: "Central",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/ssese-islands.jpg",
    images: [
      { src: "/images/ssese-islands.jpg", alt: "Ssese Islands beaches" },
      { src: "/images/lake-victoria.jpg", alt: "Lake Victoria waters" },
      { src: "/images/entebbe-botanical.jpg", alt: "Tropical scenery" },
    ],
    historicalBackground: `The Ssese Islands are an archipelago of 84 islands in the northwestern part of Lake Victoria, covering approximately 432 square kilometers. The islands have been inhabited for centuries and were historically important in Buganda kingdom politics.

Bugala Island is the largest and most developed, featuring palm-fringed beaches, forest reserves, and comfortable eco-lodges. The islands' relative isolation has preserved their natural beauty and traditional fishing communities.

The forests of the Ssese Islands are home to vervet monkeys, fruit bats, and numerous bird species. The islands also played a significant role during Uganda's civil conflicts, serving as refuges for displaced communities.`,
    charmingStory: `Legend says the islands were created when a giant serpent rose from the lake and shed its skin, which became the scattered islands. The serpent, called Nalubaale, still swims beneath the waters and protects those who respect the lake.

Islanders share stories of times when entire villages would hear beautiful singing from the water at night – the voice of Nalubaale blessing the fishermen. Even today, many fishermen won't sail on certain sacred days, honoring these ancient beliefs.`,
    coordinates: { lat: -0.3833, lng: 32.3167 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "50 km + ferry",
    driveTime: "Ferry from Bukakata (3-4 hours)",
    highlights: ["Beach Holidays", "Nature Walks", "Bird Watching", "Fishing Villages", "Forest Exploration"],
  },
  {
    id: "lake-bunyonyi",
    name: "Lake Bunyonyi",
    tagline: "Africa's Second Deepest Lake",
    location: "Southwestern Uganda",
    region: "Western",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/lake-bunyonyi.jpg",
    images: [
      { src: "/images/lake-bunyonyi.jpg", alt: "Serene Lake Bunyonyi with terraced hills" },
      { src: "/images/sipi-falls.jpg", alt: "Scenic views near Lake Bunyonyi" },
      { src: "/images/gorilla-1.jpg", alt: "Nearby attractions" },
    ],
    historicalBackground: `Lake Bunyonyi, meaning "place of many little birds" in the local Rukiga language, is a stunning crater lake located at 1,962 meters above sea level. With a depth of 900 meters, it is Africa's second deepest lake and one of the safest for swimming – it is bilharzia-free and has no hippos or crocodiles.

The lake features 29 islands, each with its own story and legend. The surrounding terraced hillsides have been cultivated for centuries by the Bakiga people, creating one of East Africa's most picturesque landscapes.

The area has significant historical importance as a hub for traditional medicine and education, with several of the islands serving as boarding schools and cultural centers.`,
    charmingStory: `Punishment Island (Akampene) carries a haunting legend. In the past, unmarried pregnant girls were left on this tiny island to die – a cruel punishment for bringing shame to their families. However, many were rescued by poor men who couldn't afford bride prices, and these unions often flourished into loving families.

Today, the island stands as a reminder of how far society has progressed, and local guides share these stories to preserve history and promote reflection.`,
    coordinates: { lat: -1.2833, lng: 29.9167 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "430 km",
    driveTime: "7-8 hours from Kampala",
    highlights: ["Island Hopping", "Canoeing", "Bird Watching", "Swimming", "Cultural Tours"],
  },
  {
    id: "rwenzori-mountains",
    name: "Rwenzori Mountains National Park",
    tagline: "Mountains of the Moon",
    location: "Western Uganda",
    region: "Western",
    category: "physical-feature",
    bestTime: "December - February, June - August",
    groupSize: "8 people max per group",
    heroImage: "/images/rwenzori-mountains.jpg",
    images: [
      { src: "/images/rwenzori-mountains.jpg", alt: "Snow-capped Rwenzori Mountains" },
      { src: "/images/sipi-falls.jpg", alt: "Mountain scenery" },
      { src: "/images/lake-bunyonyi.jpg", alt: "Mountain lake views" },
    ],
    historicalBackground: `The Rwenzori Mountains, a UNESCO World Heritage Site, are Africa's highest mountain range at 5,109 meters. Known as the "Mountains of the Moon," they were first mentioned by Ptolemy in 150 AD as the source of the Nile.

The mountains feature unique Afro-alpine vegetation, including giant lobelias and groundsels that can grow up to 10 meters tall. The glaciers, though retreating due to climate change, still cap the highest peaks including Margherita Peak on Mount Stanley.

The Bakonzo people have lived in the foothills for centuries, developing unique traditions adapted to the challenging mountain environment. Their culture and knowledge are integral to understanding the mountains.`,
    charmingStory: `The Bakonzo people tell of Kithasamba, a powerful spirit who lives in the mountains and controls the weather. Climbers traditionally make offerings before their ascent, asking for safe passage through his realm.

Many mountaineers report mystical experiences in the upper reaches – strange mists, unusual sounds, and a profound sense of being watched. The Bakonzo smile knowingly at these stories, saying Kithasamba is simply curious about his visitors.`,
    coordinates: { lat: 0.3833, lng: 29.9 },
    nearestAirport: "Kasese Airstrip",
    airportDistance: "20 km",
    driveTime: "5-6 hours from Kampala",
    highlights: ["Mountain Climbing", "Glacier Viewing", "Alpine Flora", "Bakonzo Culture"],
  },
  {
    id: "mount-elgon",
    name: "Mount Elgon National Park",
    tagline: "Africa's Largest Volcanic Base",
    location: "Eastern Uganda",
    region: "Eastern",
    category: "physical-feature",
    bestTime: "June - September",
    groupSize: "Flexible",
    heroImage: "/images/mount-elgon.jpg",
    images: [
      { src: "/images/mount-elgon.jpg", alt: "Mount Elgon caldera" },
      { src: "/images/sipi-falls.jpg", alt: "Sipi Falls on Mount Elgon" },
      { src: "/images/rwenzori-mountains.jpg", alt: "Mountain landscapes" },
    ],
    historicalBackground: `Mount Elgon, an extinct shield volcano, boasts the largest volcanic base in the world at 80 kilometers in diameter. The mountain straddles the Uganda-Kenya border and rises to 4,321 meters at Wagagai Peak on the Ugandan side.

The mountain features the world's largest intact volcanic caldera, spectacular cliffs, waterfalls, caves, and hot springs. The Kitum Cave is famous for its salt-mining elephants who have carved the cave walls for centuries.

The Bagisu people hold the mountain sacred and perform the famous Imbalu circumcision ceremony every even year on its slopes. This cultural tradition has been practiced for hundreds of years and draws participants from across the region.`,
    charmingStory: `The Bagisu legend tells that Mount Elgon was once an active volcano controlled by the god Masaba. When Masaba saw that his people were suffering from drought, he stopped the eruptions and allowed rivers to flow from the mountain to water the land.

In gratitude, the Bagisu perform the Imbalu ceremony to honor Masaba's sacrifice. Young men who complete the ritual without flinching are believed to be blessed with Masaba's strength and resilience.`,
    coordinates: { lat: 1.1, lng: 34.55 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "270 km",
    driveTime: "5-6 hours from Kampala",
    highlights: ["Hiking to Peaks", "Kitum Cave", "Hot Springs", "Waterfalls", "Imbalu Ceremony"],
  },
  {
    id: "sipi-falls",
    name: "Sipi Falls",
    tagline: "Uganda's Most Beautiful Waterfall",
    location: "Eastern Uganda",
    region: "Eastern",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/sipi-falls.jpg",
    images: [
      { src: "/images/sipi-falls.jpg", alt: "Sipi Falls cascading down Mount Elgon" },
      { src: "/images/murchison-falls.jpg", alt: "Waterfall scenery" },
      { src: "/images/lake-bunyonyi.jpg", alt: "Mountain landscapes" },
    ],
    historicalBackground: `Sipi Falls is a series of three waterfalls on the foothills of Mount Elgon, ranging from 85 to 100 meters in height. The area is famous for its stunning scenery and some of the best Arabica coffee in the world.

The Bagisu people, also known as Bamasaba, have inhabited this region for centuries. They are famous for the Imbalu circumcision ceremony, a cultural rite of passage held every even year that draws thousands of participants and spectators.

The coffee grown here, known as Bugisu coffee, is prized internationally for its wine-like acidity and fruity notes, a result of the rich volcanic soils and perfect altitude.`,
    charmingStory: `Legend tells of a beautiful girl named Sipi who lived in the village above the falls. She fell in love with a boy from an enemy clan, and when their families forbade the union, she threw herself from the cliff in despair.

The villagers say her tears formed the three waterfalls, and on misty mornings, you can still see her spirit dancing in the spray. The falls are now a place where young lovers come to pledge their eternal devotion.`,
    coordinates: { lat: 1.35, lng: 34.35 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "280 km",
    driveTime: "5-6 hours from Kampala",
    highlights: ["Waterfall Hikes", "Coffee Tours", "Abseiling", "Cave Exploration", "Cultural Tours"],
  },
  {
    id: "source-of-nile",
    name: "Source of the Nile",
    tagline: "Where Africa's Longest River Begins",
    location: "Jinja, Eastern Uganda",
    region: "Eastern",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/source-of-nile.jpg",
    images: [
      { src: "/images/source-of-nile.jpg", alt: "Source of the Nile at Jinja" },
      { src: "/images/murchison-falls.jpg", alt: "Nile River scenery" },
      { src: "/images/sipi-falls.jpg", alt: "Water features of Uganda" },
    ],
    historicalBackground: `Jinja, located at the northern shore of Lake Victoria, marks the source of the White Nile – the world's longest river at 6,650 kilometers. The exact point was identified by explorer John Hanning Speke in 1862.

The town has transformed into East Africa's adventure capital, offering world-class white water rafting, bungee jumping, and kayaking. The Owen Falls Dam, built in 1954, has slightly submerged the original source point, but the area remains historically significant.

Jinja was once Uganda's second-largest city and industrial hub. Today, it's experiencing a renaissance as a tourist destination while maintaining its colonial-era charm and vibrant Indian community.`,
    charmingStory: `When Speke arrived at the source in 1862, his local guide, a Baganda fisherman named Kira, told him that the waters of the lake were blessed by the gods. Kira's family had been fishing these waters for generations, and they believed the Nile carried their prayers to distant lands.

Today, visitors can meet descendants of those early fishing communities who still practice traditional techniques and share stories of the river's spiritual significance to local culture.`,
    coordinates: { lat: 0.4232, lng: 33.2042 },
    nearestAirport: "Entebbe International Airport",
    airportDistance: "80 km",
    driveTime: "2 hours from Kampala",
    highlights: ["White Water Rafting", "Bungee Jumping", "Boat Cruises", "Kayaking", "Quad Biking"],
  },
  {
    id: "lake-albert",
    name: "Lake Albert",
    tagline: "Africa's Seventh Largest Lake",
    location: "Western Uganda",
    region: "Western",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/lake-albert.jpg",
    images: [
      { src: "/images/lake-albert.jpg", alt: "Lake Albert with Blue Mountains" },
      { src: "/images/murchison-falls.jpg", alt: "Nearby Murchison Falls" },
      { src: "/images/queen-elizabeth.jpg", alt: "Western Uganda scenery" },
    ],
    historicalBackground: `Lake Albert, named by Samuel Baker in 1864 after Prince Albert, lies in the western branch of the East African Rift Valley. It is one of the African Great Lakes and is shared between Uganda and the Democratic Republic of Congo.

The lake covers approximately 5,300 square kilometers and is an important source of fish for the region. The shoreline features traditional fishing villages where life has remained largely unchanged for centuries.

The lake is also significant for oil exploration, with substantial reserves discovered in the Albertine Graben. The area around the lake, including Murchison Falls National Park, offers excellent wildlife viewing opportunities.`,
    charmingStory: `The Alur people who live along the lake believe it was formed when a great chief named Nyapir stamped his foot in anger, creating a depression that filled with water. The fish in the lake are said to be his warriors, transformed to protect the waters.

Fishermen still perform traditional ceremonies before major fishing expeditions, asking Nyapir's warriors for permission to fish in their territory. The most successful fishermen are those who show proper respect to the lake spirits.`,
    coordinates: { lat: 1.6667, lng: 30.9167 },
    nearestAirport: "Pakuba Airstrip",
    airportDistance: "40 km",
    driveTime: "6-7 hours from Kampala",
    highlights: ["Fishing Villages", "Boat Tours", "Bird Watching", "Cultural Encounters", "Sunset Views"],
  },
  {
    id: "crater-lakes",
    name: "Fort Portal Crater Lakes",
    tagline: "Jewels of the Rwenzori Foothills",
    location: "Fort Portal, Western Uganda",
    region: "Western",
    category: "physical-feature",
    bestTime: "Year-round",
    groupSize: "Unlimited",
    heroImage: "/images/crater-lakes.jpg",
    images: [
      { src: "/images/crater-lakes.jpg", alt: "Fort Portal Crater Lakes" },
      { src: "/images/lake-bunyonyi.jpg", alt: "Lake scenery" },
      { src: "/images/rwenzori-mountains.jpg", alt: "Rwenzori views" },
    ],
    historicalBackground: `The Fort Portal Crater Lakes region contains over 50 volcanic crater lakes formed by explosive volcanic activity millions of years ago. The lakes create one of Uganda's most scenic landscapes, with each lake having its own unique color and character.

The region is the traditional seat of the Toro Kingdom, one of Uganda's most powerful pre-colonial states. Fort Portal town, named after British administrator Gerald Portal, serves as the gateway to multiple national parks.

The area is known for its tea plantations, introduced during colonial times, which carpet the hillsides in vibrant green. The combination of crater lakes, tea estates, and the towering Rwenzori Mountains creates a landscape of extraordinary beauty.`,
    charmingStory: `The Batoro people tell of how the crater lakes were formed when gods from the Rwenzori Mountains played a game of marbles with enormous stones. Where each stone landed, water appeared, creating the lakes.

Local legend also says that some lakes are male and others female, and that they communicate with each other through underground channels. Guides point out "married" lakes that are connected, and "bachelor" lakes that stand alone.`,
    coordinates: { lat: 0.6667, lng: 30.2833 },
    nearestAirport: "Kasese Airstrip",
    airportDistance: "50 km",
    driveTime: "4-5 hours from Kampala",
    highlights: ["Lake Hiking", "Tea Plantation Tours", "Canoeing", "Bird Watching", "Toro Kingdom Tour"],
  },
]

export function getAttractionById(id: string): Attraction | undefined {
  return attractions.find((a) => a.id === id)
}

export function getAttractionsByRegion(region: string): Attraction[] {
  return attractions.filter((a) => a.region === region)
}

export function getAttractionsByCategory(category: string): Attraction[] {
  return attractions.filter((a) => a.category === category)
}

export const regions = ["Central", "Western", "Eastern", "Northern"] as const
export const categories = [
  { id: "national-park", name: "National Parks & Wildlife" },
  { id: "cultural", name: "Cultural & Historical Sites" },
  { id: "physical-feature", name: "Physical Features" },
  { id: "adventure", name: "Adventure Destinations" },
] as const
