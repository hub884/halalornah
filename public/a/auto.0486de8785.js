export const makeAuto = findWords => {
const autoAnswer = (() => {
const H = 'HARAM', M = 'MOST_LIKELY_HARAM', D = 'IT_DEPENDS', RANK = { [H]: 3, [M]: 2, [D]: 1 };
const DOUGH = M; // enzymes outside cheese (bread, buns, tortillas) with no source named: the same as in cheese. D here makes them IT DEPENDS
const SAY = {
cut: 'The list looks cut off. Turn the pack until the whole list is in the picture.',
blur: 'Some words are hard to read. Hold the pack flat and try again.',
brine: 'This list only names what was added to the food, not the food itself. Look at the name on the front of the pack.',
short: 'That is too little for an answer. We need the whole ingredient list.',
language: 'This list is not in English, so we cannot read it yet.',
empty: 'There is no ingredient list here yet.',
lost: 'We found no ingredient list in this text. Look for the word \u201cIngredients\u201d on the pack.',
};
const set = s => new Set(s.trim().split(/\s+/));
const FOOD = set(`
aai abietate absorbic acacia acai acd ace acerola acesulfame acetate acetic aceto acetyl acetylated acid acidi acidic acidified acidifier acidifiers acidify acidifying acidophilus acidphilus
acidpyrophosphate acids acini acting ada adenosine adipate adipic administered adobo adzuki aestivum agar agaricus agave ahi ahoy aicd aioli aji ajwain ala alalunga alanine albacares
albacore albumen albumin alcoholic aldehyde aleppo alfalfa alfredo algae algal algin alginate alkal alkalai alkalij alkaline alkall allspice allulose allura almond almondmilk almonds aloe
alpha alphatocopherol alphonso alpina alt alum aluminate aluminium aluminosilicate amaranth amaretti amarillo amber amfissa amidated amino amla ammonia ammonium amorphous amylase amylolytic
anaheim anatto ancho anchovies anchovy ancient angelica angus anise annato annatto anthocyanin anthocyanins anticake antifoam antifoaming antioxident antisticking apo apocarotenal apple
apples applesauce applewood apricot apricots aprx aquafaba aquamin aquaresin aqueous arabic arabica arbol arborio argentina arginate arginine arils aronia arriba arrowroot artficial arthur
artiacial artichoke artichokes articial artifcial artifical artificialflavor arugula asafetida asafoetida ascorbate ascorbic ascorbicacid ascorbyl ash ashwagandha asorbic asparagus aspartame
aspartamet aspartate aspartic aspergillopepsin astaxanthin astragalus autolysed autolyzate autolyzed avocado azodicarbonamide baby bacillus bacteria bagel baguette bai bakery baking balm
balsamic balsamico bamboo banana bananas baobab bar barbarum barbecue barbeque barely barley barn bars basil basmati basted batata bats batter battered bay bayleaf bbq bbs bean beans
bechamel bee beechwood beeswax beet beetroot beets bell bella bengal benzoate benzoic benzonate benzoyl benzyl bergamot berries berry beta betacarotene betaine betapower bha bht bhut
bicarbonate bifido bifidobacteria bifidobacterium bifidum bifidus bilberry biotin biovar birch birthday biscoff biscuit biscuits bisglycinate bisporus bisulfate bisulfite bisulfites
bisulphite bit bitartrate blackberries blackberry blackcurrant blackeye blackeyed blackstrap blanched blast bleach blendtm bleu bliss blossom blossoms blue blueberries blueberry boar boba
boil bok boletus bonded bonito bonnet borlotti botanical bowl boysenberries boysenberry brain brainpack bran brassica brazil bread breadcrumb breadcrumbs breader breading breadstick
breadsticks breaks bream breve brioche brisling brittle broccoli bromate bromelain brominated brownie brownulated brulee bruschetta brussel brussels bubble bubbles buckthorn buckwheat
buffalo bulgar bulgaricus bulgur bumped bun bunnies bunny buns burdock burrito buter butter buttercream buttercrunch butterfat butterfinger butterfly buttermilk butternut butteroil
butterscotch buttery button buttons butyl butylated butylhydroquinone butyric cabbage cacao cactus cadbury caesar caffeine cage cajun cake calabrese calabrian calamansi calamata calcium
calcum calendula callinectes calm calrose camauba cambogia camellia camu candelilla candidum candied candy cane cannabidiol cannellini cannoli canola cantaloupe canthaxanthin cap capelin
caper capers cappuccino capric caprylic capsaicin capsanthin capsicum carageenan caramel caramelised caramelized caraway carb carbamide carbohydrate carbon carbonate carbonated
carboxmethylcellulose carboxy carboxymethycellulose carboxymethyl carboxymethylcellulose cardamom cardamon carmel carmelized carnaroli carnauba carnaubawax carnitine carnosine carnosyn
carnuaba carnuba carob carom caroten carotenal carotene carotenes carotenoids carotenol carotine carp carrageen carrageenan carrageenen carragenan carrot carrots cascabel casei casein
caseinate caseinates casel cashew cashewmilk cashews casienate cassava cassia castelvetrano cat catalina catfish catsup cauliflower cavatappi cayenne cbd celeriac celery cellulase cellullose
cellulose celtic cereal cerelose ceremonial cerevisiae chaga chai chalcogramma chalcogrammus chamomile chamoy champignon chana charcoal chard cheetos cheeze chelate cherries cherry chervil
chestnut chews chex chia chick chick'n chickn chickory chickpea chickpeas chicle chicory chik'n chile chilean chilensis chiles chili chilies chilli chilpotle chimichurri chip chiplets
chipotle chips chive chives chlorella chloride chlorine chlorofluorocarbons chlorophyll chlorophyllin choc choco chocolate chocolatemilk chocolatey chocolaty choi chokeberry cholecalciferol
cholesterol choline chow choy christmas chromium chrysanthemum churro chutney ciabatta cid cider cilantro cinnamon citicoline citirc citral citrate citrates citric citricacid citron
citrulline citrus clarity clementine cloud clove clover cloves clr clumping clupea cmc co2 coagulans cob cobalamin coca cocao cocktail coco cocoa coconut coconutmilk coconuts cod codfish
coenzyme coffea coffee coffeeberry coffeefruit cognizin cohnii coho cola colada colby cole coleslaw collard collards colo color colorado colori coloring colors colour colouring colourings
colours comino commeal composed compote comprised comstarch con conc concetrate concord condensed condiments confection confectionary confectioner confectioners confetti conservative
consumption cookie cookies copper coq cor cordyceps coriander corn cornbread cornflakes cornflour cornflower cornmeal cornstarch cornstrach cornsyrup corrector costa cottenseed cotton
cottonseed couscous couverture cowpea cracker crackermeal crackers cranberries cranberry cream creamer creamery creatine creatyl crema creme cremini cremoris creole crepe crescents crimini
crisps crme croissant crostini crouton croutons crumb crumbles crumbs crust crystalized csl cucumber cucumbers culantro culture cultured cultures cum cumin cupana cupcake cupric curcuma
curcumin curly currant currants curry custard cyanocobalamin cyanocobalamine cyanocobolamin cyclodextrin cysteine cytidine daikon dairy dal dandelion date datem dates decaffeinated
decorettes dehulled dehydrate deionized del delbrueckii delta deltalactone demerara demi demineralized deproteinized dextrin dextrine dextrose dha diacetate diacetyl diacetylactis
diacetyltartaric diafiltered diammonium diastatic dibasic dicalcium diesters dietarily diglicerides diglycerdies diglyceride diglycerides diglycerids digylcerides dihydrate dihydrogen dijon
dil dill dillweed dimagnesium dimethyl dimethylpolysiloxane dioctyl dioxide diphosphate diphosphates dipotassium disc disodium dispersion distarch ditalini dog donut donuts doritos dough
doughnut doughnuts dragon dragonfruit dressing driedcontains dual duds dulce dulse dumpling dumplings durum dutched dye dyes dyglycerides eaas ear earl earth ebi echinacea eco edamame edta
edulis egcg egg eggnog eggplant eggs einkorn elbow elderberry elderflower elderflowers electrolyte electrolytic elemental eleuthero elm else emmer emulisifier emulsfier emulsifer emulsifers
emulsion enchilada enchiladas endive enrichedwheat enzymatically enzyme enzymes epazote ergocalciferol erthorbate erucic erythobate erythorbate erythorbic erythritol erythrobate erythrosine
escallion escarole espresso essence essences ester esters ethoxylated ethoxyquin ethyl eucalyptus evaporated every ewe's exhausted extarct extender extract extractive extractives extracts
extratives extravirgin faba falafel falvor falvors farfalle farina farro fat fats fatty fava favoring favors fcf fdc feed fennel fenugreek ferment ferments ferric ferrous fettuccine
fettuccini fiber fibers fibersol fibre fiery fiesta fife fig figs filbert filberts fillo filter fin fingerling first fish flagship flakes flamin flash flatbread flavanols flavedo flavonoids
flavor flavori flavoring flavorings flavors flavour flavouring flavourings flavours flavus flax flaxmeal flaxmilk flaxseed flecks fleur floic florentinus florets florina flounder flour
flours flower flowers flowing fluoride flvr focaccia foenugreek folate folic folicacid fondant fong fontal foodstarch fortification fos fraiche frank frank's freekeh fresco fresno
freudenreichii frisee fritter fritters frosted frosting froth fructan fructo fructooligosaccharide fructooligosaccharides fructose fruit fruitrim fruits fruitwood fruity frutose fudge fuji
fumarate fumaric fumed fumeric fun fungus fusilli gadus gala galactooligosaccharides galactosidase galanga galangal gallate gallo ganache ganeden ganedenbc garam garbanzo garcinia gardein
garlic gaur gbi gdl gelatinized gelato gellan gemelli genoa genovese gentian germ ghee gherkin gherkins ghost giardiniera gigas ginger gingerbread ginkgo ginseng glacier glitter glittery
glucan glucanase glucoamylase glucona gluconate gluconic glucono gluconolactone glucosamine glucose glucosefructose glucoside glucuronolactone glumate glutamate glutamic glutamine gluten
glutinous glycerides glycerin glycerine glycerol glyceryl glycinate glycine glycol glycoside glycosides gnocchi gochugaru gochujang goji goldenberries gooseberry gorbuscha gourd gpc graham
grain grainless grains grams gran granny granola granules grape grapefruit grapes grapeseed grassfed gray graziers grit grits groats groundnut group growth gt's guacamole guajillo guanabana
guanosine guanylate guar guarana guargum guava guayusa guerande guittard gulf gum gumbo gumdrops gumi gumming gums gun habanero haddock halibut halkidiki halloween harengus harina harissa
hash hass hatch hawthorn hazelnut hazelnuts hci hcl head health heath helveticus hemicellulase hemp herb herbal herbs herring hershey's hesperidin hexahydrate hexameta hexametaphosphate
hibiscus hickory hidrogenated hip hips hispanica histidine hodo hoisin holly hom hominy hommus honey honeybush honeycomb honeycrisp honeydew hop hops horseradish hpmc huckleberries
huckleberry huito hummus husk husks huy hydro hydrochloric hydrochloride hydrocholoride hydrogen hydrogentated hydrolized hydrolysate hydrolysates hydroquinone hydroxide hydroxy
hydroxybutyrate hydroxylated hydroxypropyl hydroxypropylcellulose hydroxytoluene hypophthalmus iceberg icing iii illipe imo impastata inchi incl indigo infantis infusion ing inhibitori ink
inosinate inositol interesterfied inulin invertase invest iodate iodide iodine iodised iodized iron island isobutane isobutyrate isoleucine isomalt isomalto isomaltooligosaccharide
isomaltulose ivory iwon jackfruit jacobsen jaggery jalapeno jalapenos jalapeo jalapeos jalepeno jam jamaican japonica jasmine jelly jerusalem jewels jicama jimmies jolly jolokia joy juice
juiceconcentrate juices jujube jun juniper jus kaffir kaiser kalamata kale kamut kaniwa karaya kashi kat katsuwonus kefir kellogg's kelp kemel kernal kernel kernels keta ketchup keto
khorasan kibbled kidney kikurage kimchi kisses kiwi kiwifruit kohlrabi koji kola kombu kona konjac ksm kudzu kumquat kung lacidophilus lacinato lactalbumin lactase lactate lactic lactilate
lactis lactitol lacto lactobacillus lactococcus lactoesters lactone lactose lactospore lactylate lactylic lakanto lake lakes lasagna latic latte laurel lauric lauryl lavash lavender laver
leaf leafy leavener leavening leche lechithin lecithin lecithine lecithins lecitin lecthin leek leeks leghemoglobin legume lemon lemonade lemongrass lemons lentil lentils les lettuce leucine
leuconostoc levain licorice lily lima lime limes limon limonene linden lingonberries linguine linguini linoleic linolenic linseed lion's liquorice litopenaeus loaded loaf lochhead locus
locust lodide lodized lolla lollipop lollipops lollo longan longum loose lot lotus lovage lucky lucuma lucy's luke's lupin lupine lupini lutein lychee lycium lycopene lysine lysozyme m's mac
maca macadamia macadamias macaron macaroni macaroon mace mache macin mackerel mafalda magnatum magnesium mahi maitake maize malate mali malic malt malted maltitol malto maltodexrin
maltodextin maltodextrin maltodextrine maltodextrins maltol maltose maltrodextrin mandarin mane manganese mango mangoes mangos mangosteen manicotti manioc mannitol manuka manzanilla maple
maqui maraschino marc marcona margarine marinara marine marion marionberries marionberry marjoram market marmalade marshmallow marshmallows marzano marzipan masa masago masala mash matcha
matchstick mate matrix matzo matzoh maui maximum mayo mayocoba mayonnaise mct meal mecobalamin medjool medley mein melanosporum melatonin melon menadione menaquinone menhaden menthe menthol
meringue mesenteroides mesquite meta metabisulfate metabisulfite metabisulphite metamyosyn metaphosphate methionine methoxyl methycellulose methyl methylbutyrate methylcellulose
methylcobalamin methylfolate methylparaben meyer mfg mica micellar micro microcellulose microfiltered microground micromilled micron mid mik mil milano milk milkfat milky millet minced
mineral minerals mint mirepoix miso mission mizuna mlk mocha mochi mod modena modifed mojo molasses mold molybdate molybdenum mon monitrate monk monkfruit monoammonium monoand monobasic
monocalcium monocalciumphosphate monodiglyceride monodiglycerides monoester monoesters monoglyceride monoglycerides monogylcerides monohydrate monohydrochloride monoitrate mononitrate
mononitrite monontrate monooleate monophosphate monopotassium monosodium monostearate monosterate monounsaturated monoxide monster monterey montmorency morello moringa morita morsels mother
mousse mozuku msg muelleri muffin mulberries mulberry mullet multi multicolored mung muscat muscovado mushroom mushrooms mustard mycelia mycelium mycoprotein mylk myrtle mytilus naan nacho
nacin naicin napa nappa nat nata natamycin national naturaland naturalflavor naturalflavors navy nectar nectarine nemipterus neotame nerka nestl nestle nettle niacin niacinamide nibs nicoise
nicotinamide nigari nigella nigiri nisin nitrate nitrates nitrite nitrites nitrous nixtamalized nondairy nonfatmilk nongmo noni nontat noodle noodles noor nopal nori nothing nougat nte
nucleotides nulomoline nut nutella nutmeats nutmeg nutmilk nutritional nuts nutter oak oakwood oat oatmeal oatmilk oats oil oils okra oleic oleifera olein oleo oleoresin oleoresins oleracea
oleyl oligofructose oligosaccharide oligosaccharides olismart olive olives oll omega omelet oncorhynchus onion onions oolong orange oranges oregano oreo org orgain organiccontains orgen
orris ortho orthophosphate oryzae orzo owyn oxidase oxide pak pal pale paleo palm palmate palmfat palmfruit palminate palmitate palmitic palmkernel palmoil palmolein panax panca pancake
pancakes pandan pangasius panini panko panthenol panthothenate pantothenate pantothenic pao papain papaya paprika par paraben parabens paracasei pareil pareils parika parsely parsley parsnip
partskim pasilla passata passion passionfruit past pasta paste pasterized pasterurized pasteurize pastry pastuerized pasturized pattie paullinia pdo pea peach peaches peanut peanuts pear
pears peas pecan pecans pectin pectinase peel pekoe pelagicus pelamis penaeus penicillium penne pens pentahydrate peony pepe pepita pepitas peppadew pepper peppercorn peppercorns peppermint
pepperoncini peppers peptides pequin perch perilla periodate permeate peroxide perservative perservatives persimmon pesto petal petals pete petrolatum pez pgpr phenylalanine phophate
phospahte phospate phosphate phosphated phosphates phosphatide phosphatidylserine phospholipids phosphoric phosphorus phosphoryl phyllo phylloquinone phytase phytomenadione phytonadione
picante pickle pickles pico picolinate pie pigeon pike pilaf pilchardus pili piloncillo pimento pimiento pina pine pineapple pineapples pinenuts pinto piquante piquillo piquin piri pistachio
pistachios pit pita pits pizza place plam plamitate plantain plantains plantarum pleoticus plum plums poblano pod pods polenta pollack pollen pollock poly polydextrose polydimethylsiloxane
polyglycerate polyglycerol polyglycitol polynicotinate polyols polyoxyethylene polyphenols polyphosphate polyphosphates polyricinoleate polyricinoleic polysiloxane polysorbate pomace
pomegranate pomodoro ponzu pop popcorn poppy poppyseed poppyseeds pops porcini portabella portabello porter portobello portunus pot potasium potassium potato potatoes potstickers pottasium
powder powered praline pralines prebiotic premier prep preservative preservatives preservatne pretzel pretzels prewashed prickly prime prior pro probiotic probiotics propane propinate
propionate propionibacterium propionic proplyene propolis proprionate propyl propylene propyleneglycol propylparaben protein proteins proten proteolytic protien proto proud provence prune
prunes prussiate psyllium pucker pudding puffs pullman pulp pulse pulses pumace pumpernickel pumpkin puree purees purple puya pyridoxal pyridoxine pyro pyrodoxine pyrophoshate pyrophospate
pyrophosphate quart quercetin quiche quillaia quillaja quince quinine quinoa quins rabe radicchio radish raisin raisins ramen ranch rape rapeseed rasins raspberries raspberry ravioli ray's
rbd reaper reb rebaudiana rebaudioside rebiana red redhot redistilled redmond redmond's redskin reducediron reese's refiner's refried reishi rejuvelac relaxer relish rennetless resin
restricted resveratrol retinol retinyl reuteri revel rhamnosus rhodiola rhubarb ribo ribofavin riboflavin ribonucleotide ribonucleotides ribose ribotide rica rice ricemilk ricinoleate
ricotta ridge rigate rigati rigatoni rind ripptein rising ritz roboflavin rochester rod roe rold roma romaine roman ron rooibos root roots roquefort roqueforti roquefortii rosa rose rosehip
rosehips rosemary rosin rossa rotini roux rowanberry royal ruby russet rustic rutabaga rye s'mores saba saccharin saccharomyces saccharose sacha sachet sacs safflower saffron sage sago saib
saigon sait sal salad salar salba sali sall salmo salmon salsa salt salti salts salty salvia sambal san sanding sandwich santa sap saponaria sapp sardina sardine sardines sarsaparilla
sashimi sassafras sat sativa saturated sauce sauces sauerkraut saute saviseed savory savoy scallion scallions scampi scfos schisandra scone scorpion scramble scrambled sea seasalt seasame
seasoning seasonings seaweed sectors seed seeds seitan sel selenate selenite selenium selenomethionine semisoft semolina sencha senna seperated sequins serine serrano sesame sesamemilk
sesbania seville shallot shallots shares shea sheanut sherbet shermanii shiitake shine shiso shitake shoot shoots shortbread shortening shorting sichuan silica silicate silicium silico
silicoaluminate silicon silicone sin sinensis size skimmilk skip skipjack skittles skyr slaw slippery slt smart smith smoothness snickerdoodle snickers snouts snow snowflake sockeye soda
sodium sodiumbicarbonate sodiumphosphates soduim sodum softener soi sojae sole sonoma soozy's sorbate sorbet sorbic sorbital sorbitan sorbitol sorghum sorrel soup sourdough soursop sous
southwestern soy soya soyabean soybean soybeanoil soybeans soyflour soylecithin soymay soymilk soynuts spaetzle spaghetti spearmint spears species speckled spectrum speculoos spelt spice
spices spinach spirulina splenda spores sport sprinkles sprout sprouts squash sriracha ssl stabiliser stabilisers stabilizer stabilizers stablizer stalk stalks starbucks starburst starch
starches starchmodified starlight startch starts stearate stearic stearin stearine stearoyl stearyl stearyol steel steelhead sterols steroyl stevia steviol sticky stinging stir stix store
strach strains straw strawberries strawberry straws strengthener streptococcus streusel string struvite suagr substance substances subtilis sucanat succinate succinic sucralose sucromalt
sucrose sugar sugarcane sugars suger suitable sulfate sulfer sulfite sulfites sulfosuccinate sulfur sulphate sulphite sulphites sulphur sultana sultanas sumac sunchips sundried sunflower sup
superfood superfoods supergrain surimi sushi svetol swai swedish sweetcorn sweetcream sweetener sweeteners sweetner sweetpotato swordfish syrup syrups szechuan tabasco taco tagatose tahini
tail tails tajin talc tamarind tamarindo tangerine tangle tango tannic tanzania tapatio tapioca tapioka taploca tara taralli taro tarragon tartar tartaric tarter tartrate tartrazine tarts
tasteless tat tatsoi taurine tavern tbho tbhq tea teff tellicherry tempeh tempura tentacles teriyaki tertiary tetra tetrapotassium tetrasodium texmati textured thaimin thaimine thamin
thamine thaumatin theanine theobroma theobromine thermophilus thiamin thiamine thiaminemononitrate thiaminmononitrate thiocyanate thiosulfate thistle thompson thread threadfin threonine
thunnus thyme tidbits tigernut tikka tilapia tilia tips titanium toast tocopherals tocopherol tocopherols tocopheryl toffee tofu toll tomatillo tomatillos tomato tomatoe tomatoes topping
tortellini tortilla tortillas torula tragacanth trail transglutaminase transitional trate treacle treenuts trehalose tri triacetin tribasic tricalcium triethyl triglyceride triglycerides
trimagnesium tripeptides triphosphate tripoly tripolyphosphate tripotassium trisodium trisource tristearate triticale tron trout truffle tryptophan tuber tulsi tumeric tuna turbinado
turmeric turnip tutti twix twizzlers typickle tyrosine tzatziki ubiquinol udon uht ultragrain umami ume unblanched unbleachedenriched unflavored unsmoked unsweet urad urea uridine usa
valencia valerian valine van's vanila vanilin vanilla vanillan vanillin vannamei vapor variegate veg vega vegatable vegd vegenaise vegetable vegetables vegetal veggie veggies vegtable velvet
vera verbena vermicelli very vidalia vide vinaigrette vinegar violet vitafiber vitamin vitamina vitaminc vitamine vitamins vitt vol vpp vulgaris wafer wafers waffle wakame walnut walnuts
wasabi water watercress watermelon wax waxes waxy wayfare wellmune what wheat wheatberries wheatflour wheatgerm wheatgrass whet whey whitefish whitening wholemeal wholewheat whoppers
wildberry wildflower wintergreen wok wonton woodsmoke worcestershire worchestershire xantahn xantan xantham xanthan xanthum xathan xylanase xylitol xylose yacon yam yams yeast yellow
yellowfin yerba yest yoghurt yogurt yolk yolks yuca yucca yukon yumberry yummi yuzu za'atar zante zein zero zest zinc ziti zucchini
`), SAID = set(`
a about above absorbed acidity acidulant activated active actual add added adding addition additional additionally additive additives adds adjust african after aged agent agents aid aids air
alaska alaskan alkali alkalized all allergen allergens allergies allergy alliance allow also alternative aluminum amazing american amount amounts an and anhydrous animals anti antibiotic
antibiotics anticaking antimicrobial antioxidant antioxidants any apparent approved approx approximately are aroma aromatic art artesian artificial artificially artisan as asadero asiago
asian aspergillus assam assorted at atlantic attached australian back backs bacterial bag baked baker's bakers balance ball balls bark barrel barrels base based batch bavarian be beads beat
beefsteak been before belgian best between beverage beverages beyond big billion binder biodynamic bioengineered bison bite bites bits bitter bittersweet black blackened bleached blend
blended blends blood body boiled bold bone boneless bones boston both bottle bottled bottom bottoms bouillon bovine braised brand brazilian breakfast breast breasts brew brewed brewer
brewers brewing brie bright brilliant brine broad broiled broken bromated brown bst bud buds buffered bulk bulking burger burgers burnt businesses by caking calf california calories can
canada canadian canned carbonation card care carefully caret carolina carrier case casing casings cask caught cell cells center centers certified ceylon cfu chain char charbroiled chemical
chewing chewy chill chilled china chinese choice chopped chunk chunks chunky clam clams clarified clasico class classic clean clear clouding cloudy club cluster clusters cncm coarse coarsely
coated coating coatings cold colombian colorant colorants colored coloured com combination comes communities complete complex compliance components compound compressed concentrate
concentrated concentrates conditioner conditioners conditions cone cones confectionery consist consisting contain contained container containing contains content contents control controlled
controls cook cooked cooking cool core cottage country covered cow cow's cows crab crabmeat crabs cracked crafted creamy crisp crisped crispy crop crops crumble crumbled crunch crunchy crush
crushed crustacean crustaceans crystal crystalline crystallized crystals cubed cubes cultivated cup cups curd curds cure cured curing curls current custom cut cutting daily danish darjeeling
dark day days deactivated decorated decorating decoration decorations decorative deep defatted degermed degerminated deglet dehydrated delicious deluxe deodorized derivative derivatives
derived desiccated designer dessert dessicated developing dice diced dices diet dietary difference different digest digestion digestive diluted dip dipped dipping discoloration dispense
distillate distilled dl does domestic dop double down drained dried drink drinks drizzle drizzled drop drops dry due during dust dusted dusting dusty dutch each eat edible effect either
electrolytes elk emulsified emulsifier emulsifiers emulsifying encapsulated encased ends energy engineered engineering english enhance enhanced enhancer enhancers enriched enriching
enrichment enrobed ensure epg epic equipment equivalent essential ethical european everything except excess excessive expeller extend extra extracted extraction extruded eye eyed eyes
facility fair fairer fairtrade family fancy farm farmers farms fashioned favor fcc fda fed fermentation fermented feta field file filets filled filler fillet fillets filling filtered fine
finely finest finished finishing fire firming firmness five flake flaked flame flamebroiled flat flavored flavorful flavoured florida flow foam foaming follow following food foods for forest
form formation formula formulation fortified found four fraction fractionated fragments france free freeze french fresh freshly freshness fried friendly fries from frozen fry frying full
fully fungal future garden garnish gel gelling gems general genetic genetically giant glace glaze glazing global gmo goat gold golden good goose gouda gourmet grade gram grand granular
granulated grass grated grating great greater greek green grey grill grilled grind ground grown guo halal half halved halves hamburger hamburgers han hand handmade hard hardwood harmless
harvest has havarti have hawaiian heal hearts heat heavy heirloom help hen hens high highly himalayan holiday holy homemade homestyle homogenized hormone hormones hot house hull hulled hulls
human humane humectant hungarian hydrated hydration hydrogenated hydrolysed hydrolyzed ice idaho identical identity if igp imitation impart imparts imported improve improved improver
improvers improves in inactivated inactive include included includes including india indian indicates individually indonesian inert info information infused ingredient ingredients inhibit
inhibitor inhibitors injected inner inside insignificant inspired instant instantized interesterified intersterified into invert ionized irish irradiated is isolate isolated isolates israeli
it italian italy its itself japanese jerky jersey jumbo just keep kentucky kettle key kid king kit knot kombucha korean kosher label lady lamp land large laxative layer layered lean least
leavened leaves leaving less lessof level life light lightly like line lines link links lipases liquid liquor list lite little live liver livers lobster local long loss louisiana love low
lower lowfat luo madagascar made maine maintain maintains make makes manufacture manufactured manufacturer manufacturing marble marinade marinated marked marks mascarpone mashed mass
material matter max may means mechanically mediterranean medium meet melt mexican mexico michigan microbial microcrystalline microencapsulated micronutrients mild mill milled million min
mini miniatures minimally minimum minor mix mixed mixes mixture modified moist moisture mollusk mollusks mono months more most mountain msc mtcc multigrain mussel mussels must native natural
naturally nature nbsp neat needed negligible net neufchatel neutral never new nine nitrogen no non nonfat nonhydrogenated nonnutritive nonpareil nonpareils north northern northwest norwegian
not ntss nuggets number nutrient nutrients nutrition nutritive occasional occur occuring occurring occurs ocean octopus of off old on one only opportunities or oregon organic organically
oriental origin original orless osmosis other our out outer outside oven over overlay own oxidant oxidation oxidized oyster oysters pacific pack package packaged packaging packed packet
packets pad pan paper parboiled parfried park part partially partly parts passover pastel pasteurised pasteurized pasture patch patent patties patty pearl pearlescent pecorino peeled pen per
percent permitted peru peruvian petite pgi pheasant phenylketonurics philippines picked piece pieces pig pigment pigments pigs pink pinwheels pitted plain plant plants plasma please plus
pocket polish polished polishing popped popping porcine portion pouch poultry pound powdered power ppm prawn prawns pre prebrowned precooked predust predusted prefried pregelatinized premium
premix preparation prepared present preserve preserved preserves preserving press pressed prevent previously process processed processes processing produce produced producers product
products project promote propellant proportion proportions proprietary protease proteases protect protectant protected protecting protective provide provides puff puffed punch pure purified
purpose quail quality quartered quarters queen quick rabbit rainbow rainforest raised raising range raw rbgh rbst ready real recipe reconstitute reconstituted reduce reduced reducing
reduction reef refined refiners refinery refresher refrigerated regular regulate regulates regulator regulators rehydrated release released removed rendered rennets replacer resinous
resistant responsibly restored retain retainer retaining retains retard retention reverse rib ribbon ribs rich ring rings ripe ripened ripple rippled roast roasted rock roll rolled rolls
romano rotisserie round rspo rub rubbed runny salted same sauted sauteed say scallop scallops seafood seal seared season seasonal seasoned secret sections sediment see seedless segments
select self semi semisweet separated separation sequestrant serve serves serving set seven shade shake shaped shapes shared sharp shaved shavings sheep shelf shell shelled shellfish shells
short shown shred shredded shreds shrimp shrimps siberian sicilian sifted significant significantly silk silky silver simple single skim skimmed skin skinless skins slat slice sliced slices
slider slightly slivered slow small smiles smoke smoked smokehouse smokey smoky smooth snack snacks snap snaps soaked soft solar solid solids soluble solution some sour source sources south
southern southwest spain spanish sparkling special specks spicy spirit spirits split spoilage sponge spp spray sprayed spread spreadable spring sprinkle sprouted square squeezed squid ssp
stabilised stability stabilize stabilized stabilizing stable standard standardized standards star stars starter statement steak steaks steam steamed steeped stem stems sterilized stick
sticking stomach stone stoneground strained strength strip strips structured stuffed stuffing style sub subsp substitute such sufficient sulfured sulphured summer sun sunset super superfine
supplement supplements support supreme surface sustainable sustainably sustained sustains sweet sweetened swimming swine swirl swiss synthesized synthetic system table tack tahitian tangy
tart tartness taste tasting tasty temperature tender tenderizer tenderloin tennessee tested texas texture texturized texturizer thai thailand than that the their them then these thick
thicken thickened thickener thickeners thickening thickness thigh thighs thin this those three through tilde time tiny to toasted top topical topped topper toppers tops total trace traces
tracks trade traded trading traditional trans treated treatment tree trim trimmed triple trivial tropical true tube tubes turkish tuscan twist twists two type types ultra ultrafiltered
unbleached unbromated uncooked uncured under unenriched unfiltered uniform unmodified unpasteurized unpeeled unrefined unsalted unsulfured unsulphured unsweetened untreated up usda use used
uses using usp vacuum valley value variable variety various vary varying vegan vegetarian venison verified vermont viable vietnam vietnamese vine vines virgin virginia visit vit vital volume
wall warm wash washed washington way we weight well west wet when which while whip whipped whipping white whiteness whites whole wholegrain wide wild will wing wings winter wisconsin with
within without wonf wood wrap wrapped wrapper www x yard year york you young your zabiha zabihah zealand zesty
`), ABROAD = set(`
aceite acido acidos acqua acucar agua ail algodon almidon amido amidon arome aromen aromes artificiel artificiels au aus aux avec azeite azucar backpulver bakpoeder beurre bevat bevatten
bicarbonato blanco ble bloem boter burro cacahuate cacahuates cacahuetes calcio canela cebola cebolla citrico citrique citronensaure cloruro colorante colorantes colza concentrado
conservador conservante conservantes conservateur contem contener contenere contenir contiene contienen contient cukier da das de degli dei della den der des deshidratada deshidratado di die
do dos du ei eier ein eine el em emulgator emulgatoren emulsifiant emulsifiants emulsionante emulsionantes en enriquecida enriquecido enthalt entier epices ernte especias est et extracto
extrait farine farinha fecula fermento fett fette fiocchi fluide fosfato frumento fur gerste girasol girassol glucosa glutamato goma graisse grano gras grasa grasas gruau hafer hecho hefe
het huevo huevos huile hydrogenee hydrogenees ingrediente ingredienten ingredientes ingredienti jarabe jodium jugo kakao kakaobutter kakaomasse kan kann kochsalz koolzaadolie la lactosuero
lait las lecitina leite levadura levure lievito lo los magermilchpulver maicena mais maiz maltodextrina manteiga mantequilla masse mehl melk mielie milch milchpulver mit mjolk mleko
modificada modificado modifie modifiee moutarde naranja natur naturales naturel naturelle naturelles naturels naturliche nicht nitrito noisettes noix oder oeuf oeufs oignon ol olej olio ou
ovos palma palme palmol paprikapulver pasteurise patata peut pfeffer pflanzliche pflanzliches pimenta pimienta pode poden poivre polvere polvo pomme pommes por poudre pour pszenna puede
pulver puo queso raapolie rapsol riz roggen rohr sabor sabores saborizante saborizantes sale salz sauerungsmittel saure saureungsmittel schlagsahne seigle sem senf siero sirop socker sodio
soia soja sojabohnen sojalecithin sojasauce sol sonnenblumenol soro sucre sucres sucro suero suiker sulfato tarwe tarwebloem tarwemeel tomate tomates tournesol tracce trazas trigo un una und
uova vatten vegetais vegetale vegetales vegetali vehnajauho verdickungsmittel vetemjol vitaminas vitaminen vitamines volle vollmilchpulver von wasser weizen weizenmehl zout zucchero zucker
zumo zwiebel zwiebeln
`);
const STRICT = {};
for (const w of set('gelatin gelatine gelatins collagen pork bacon ham hams lard tallow suet beef chicken turkey meat meats broth stock sausage sausages pepperoni salami prosciutto mutton lamb veal duck animal alcohol ethanol wine wines beer rum bourbon brandy liqueur whiskey vodka tequila sherry cognac')) STRICT[w] = H;
for (const w of set('rennet pepsin lipase enzyme enzymes cheese cheeses cheddar parmesan mozzarella provolone')) STRICT[w] = M;
for (const w of set('carmine cochineal shellac')) STRICT[w] = D;
const HIDDEN = /[\u00ad\u200b-\u200f\u2060\ufeff_]/;
const PLAIN = { '\u2018': "'", '\u2019': "'", '\u2010': '-', '\u2011': '-', '\u2012': '-', '\u2013': '-', '\u2014': '-', '\u2212': '-', '\u2022': ',', '\u00b7': ',', '\u25cf': ',', '\u25aa': ',', '\u2023': ',', '\u25e6': ',',
'\u3001': ',', '\u3002': '.', '\u3010': '(', '\u3011': ')', '{': '(', '}': ')', '|': ',', '\u2026': '...', '\ufb01': 'fi', '\ufb02': 'fl', '\u0153': 'oe', '\u0152': 'OE', '\u00e6': 'ae', '\u00c6': 'AE', '\u00df': 'ss', '\u00f8': 'o', '\u00d8': 'O', '\u0131': 'i', '\u0142': 'l', '\u0141': 'L' };
function read(text) {
let t = '', at = [];
const put = (s, i) => { for (const c of s) { t += c; at.push(i); } };
for (let i = 0; i < text.length; i++) {
const c = text[i], n = c.charCodeAt(0);
if (HIDDEN.test(c)) continue;
if (c === '&' && /^&amp;/i.test(text.slice(i, i + 5))) { put('&', i); i += 4; continue; }
if (PLAIN[c]) put(PLAIN[c], i);
else if (c === '\n' || c === '\r') put('\n', i);
else if (/\s/.test(c)) put(' ', i);
else if (n > 0xff00 && n < 0xff5f) put(String.fromCharCode(n - 0xfee0), i);
else if (n >= 0xc0 && n < 0x250) put(c.normalize('NFD')[0], i);
else put(c, i);
}
t = t.replace(/([a-z]{3})[1-9](?![0-9a-z])/gi, '$1 ');
const drop = [];
for (const m of t.matchAll(/([a-z]+)(-?)[ ]*\n\s*(?=([a-z]+))/gi)) {
const a = known(m[1]), b = known(m[3]), one = known(m[1] + m[3]), s = m.index + m[1].length;
if (m[2] && (one || !(a && b))) drop.push([s, m.index + m[0].length]);
else if (m[2]) drop.push([s + 1, m.index + m[0].length]);
else if (one && !a && !b) drop.push([s, m.index + m[0].length]);
}
if (drop.length) {
let u = '', from = 0; const to = [];
for (const [s, e] of [...drop, [t.length, t.length]]) { u += t.slice(from, s); for (let i = from; i < s; i++) to.push(at[i]); from = e; }
t = u; at = to;
}
return { t, at };
}
const has = w => FOOD.has(w) || SAID.has(w) || STRICT[w] !== undefined;
const ENDS = [[/s$/, ''], [/es$/, ''], [/ies$/, 'y'], [/ed$/, ''], [/ed$/, 'e'], [/ing$/, ''], [/ing$/, 'e'], [/ly$/, '']];
function known(w) {
w = w.toLowerCase().replace(/'s?$/, '');
return has(w) || ENDS.some(([a, b]) => a.test(w) && has(w.replace(a, b)));
}
const CHEMICAL = /(?:ate|ide|ite|ose|ium|ine|ic|yl|ol|ase|ene|one|ein|in|phyll|berry|berries|root|seeds?|wheat|milk|cream|corn|nuts?|fruits?|beans?|leaf|grass|melon)$/;
const tokens = (t, s, e) => [...t.slice(s, e).matchAll(/[a-z0-9]+(?:'[a-z]+)?/gi)].map(m => ({ w: m[0].toLowerCase(), s: s + m.index, e: s + m.index + m[0].length }));
function apart(a, b, max) {
if (Math.abs(a.length - b.length) > max) return max + 1;
let row = [...Array(b.length + 1).keys()];
for (let i = 1; i <= a.length; i++) {
const next = [i];
for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
row = next;
}
return row[b.length];
}
const shape = w => w.replace(/0/g, 'o').replace(/[1l]/g, 'i').replace(/5/g, 's').replace(/8/g, 'b').replace(/3/g, 'e').replace(/4/g, 'a').replace(/[69q]/g, 'g').replace(/rn/g, 'm').replace(/vv/g, 'w');
const SHAPES = Object.keys(STRICT).map(w => [w, shape(w)]);
function near(w) {
if (w.length < 3 || known(w) || /^\d+[a-z]{0,3}$|^[a-z]\d+$/.test(w)) return '';
const x = shape(w);
for (const [k, y] of SHAPES) if (x === y || (k.length > 3 && apart(x, y, k.length > 7 ? 2 : 1) <= (k.length > 7 ? 2 : 1))) return k;
return '';
}
const rx = s => new RegExp(`(^|[^0-9a-z])(?:${s.replace(/ \?/g, '\\s*').replace(/ /g, '\\s+')})(?![0-9a-z])`, 'gi');
function each(re, t, go) {
re.lastIndex = 0;
for (let m; (m = re.exec(t));) { const s = m.index + m[1].length, e = m.index + m[0].length; if (e > s) go(s, e, t.slice(s, e)); else re.lastIndex++; }
}
const HEADS = rx('(?:(?:other|active|inactive|medicinal|non-medicinal) )?(?:ingredients?(?: list| statement| declaration)?|ingredientes|ingredienti|ingredienten|ingredienser|zutaten|innehall|skladniki|bestanddelen|sastojci|sestavine|icindekiler)');
const STOP = rx("(?:distributed|distr|manufactured|mfd|mfg|packed|packaged|produced|made|imported|marketed|sold|prepared|baked|roasted)\\.? (?:exclusively |only |and (?:distributed|packed|packaged|sold|marketed) )?(?:by|for)|dist\\.? by|(?:nutrition|supplement) facts|nutrition(?:al)? information|serving size|servings? per|amount per serving|% daily value|net (?:wt|weight)|keep (?:refrigerated|frozen|in|cool|dry)|refrigerate after|store (?:in|at|below|unopened|frozen|refrigerated)|best (?:by|before|if|when)|use by|sell by|exp(?:iry)? date|www|https?|visit (?:us|our)|call (?:us|toll|1)|toll free|questions|customer service|product of|made in(?! (?:an?|the|our|shared) )|all rights reserved|please recycle|scan here");
const COOK = rx('(?:cooking |heating |preparation |baking |microwave )?(?:directions|instructions)|preheat|serving suggestions?|not (?:recommended|intended|suitable) for|consult your');
const TALK = rx('how to|recipes?(?: ideas?)?|warnings?|cautions?|perfect (?:for|with)|great (?:for|with|on)|enjoy|try (?:it|with|our|these)'); // these only where a sentence begins: "BBQ recipe pork jerky" is an ingredient
const NOTE = rx('(?:may|might|could) (?:also |still )?contain(?: traces? of)?|facilit(?:y|ies)|equipment|(?:same|shared) (?:production )?(?:lines?|machines?|machinery|kitchens?|plant|fryers?|oil)|in an? (?:plant|factory|bakery|kitchen|building) (?:that|which|where|with)|also (?:process|handle|pack|make|produce)[a-z]*');
const ALLERGEN = 'bioengineered|wheat|milk|dairy|soy|soya|soybeans?|eggs?|peanuts?|tree|nuts?|almonds?|cashews?|walnuts?|pecans?|hazelnuts?|pistachios?|macadamias?|coconuts?|fish|shellfish|crustaceans?|sesame|gluten|barley|rye|oats?|mustard|celery|lupin|sulph?ites?|sulfites?|phenylalanine|caffeine|lactose';
const HANDLED = new RegExp(`^(?:${ALLERGEN}|and|or|such|as|including|incl|like|e|g|contains?|products?|ingredients?|other|also|the|brazil|pine|butternuts?|beechnuts?|chestnuts?|filberts?|pilinuts?|shea|lychee|cod|pollock|salmon|tuna|anchov(?:y|ies)|bass|flounder|tilapia|crabs?|shrimps?|lobsters?|crayfish|crawfish|prawns?|casein|whey|kamut|spelt|triticale|wheat)$`, 'i'); // what a note about the factory names
const ALLERGY = rx(`(?:contains?|allergens?(?: information| advice| info| statement)?|allergy (?:information|advice|info))\\s*:?\\s*(?:contains?\\s*:?\\s*)?(?:(?:${ALLERGEN}|and|or|ingredients?|food|derivatives?|products?)[\\s,&/:()]*)+(?=[.*\\n]|$|(?:made|may|manufactured|produced|processed|distributed|packed|net|product|this)\\b)`);
const HALAL = /\b(?:halal|zabihah?|dhabihah?)\b/i, UNHALAL = /\b(?:non|not|no|isn't|never|without)[- ]+(?:[a-z]+ ){0,2}(?:halal|zabihah?|dhabihah?)\b/i;
const says = s => HALAL.test(s) && !UNHALAL.test(s);
const only = s => says(s) && !/[a-z]/i.test(s.replace(/\b(?:halal|zabihah?|dhabihah?|certified|certification|approved|slaughtered|hand|cut|sourced?|sources|from|by|the|an?|animals?|is|are|all)\b/gi, ''));
const PIG = /\b(?:pork|porcine|pigs?|swine|hogs?)\b/i, LAND = /\b(?:beef|bovine|cows?|cattle|cowhide|pork|porcine|pigs?|swine|chicken|poultry|animals?|calf|kid|lamb|sheep|goat)\b/i, FISH = /\b(?:fish|tilapia|cod|pollock|salmon|carp|catfish|pangasius|marine|seaweed)\b/i;
const FINE = '(?:microbial|microbially|vegetable|vegetarian|vegan|plant|fungal|bacterial|yeast|synthetic|non[- ]?animal|fermentation|fermented|fermentation[- ]produced)';
const BEFORE = new RegExp(`${FINE}[- ]*(?:derived|based|sourced?|produced)?(?:\\s*(?:,|and|or|&|/|and/or)\\s*${FINE}[- ]*(?:derived|based|sourced?|produced)?)*\\s*$`, 'i');
const LINK = '(?:is|are|was|were|made|derived|produced|sourced?|sources?|obtained|comes?|coming|used|of|from|with|by|a|an|the|all|100 ?%?|only|natural|pure|purely|this|product|in|non[- ]gmo|organic|contains?|including|kosher)';
const NOUN = '(?![- ]+(?:colou?r\\w*|juices?|oils?|gums?|powders?|starch\\w*|fats?|shortening|proteins?|fib(?:er|re)s?|cellulose|glycer\\w*|extracts?|broth|stock|solids?|cultures?)\\b)';
const BEHIND = new RegExp(`^\\s*[*\\u2020\\u2021^+:,-]*\\s*[(\\[]*\\s*(?:${LINK}[\\s:-]+)*${FINE}\\b${NOUN}`, 'i');
const FOOTNOTE = mark => new RegExp(`${mark.replace(/[*+^]/g, '\\$&')}\\s*(?:(?:${LINK}|enzymes?|rennets?)[\\s:-]+)*${FINE}\\b${NOUN}`, 'i');
const FINE_ENZYME = /^(?:[a-z]+ ){0,2}(?:amylases?|glucoamylase|invertase|papain|bromelain|lactase|lysozyme|transglutaminase|xylanase|cellulase|hemicellulase|pectinase|asparaginase|phytase|glucose oxidase|catalase|ficin|actinidin|peroxidase|beta[- ]glucanase|glucanase|galactosidase|alpha[- ]galactosidase|protein[- ]glutaminase)(?: enzymes?)?$/i;
const X = "(?:pork|gelatine?|lard|alcohol|meat|beef|chicken|animal(?: products?| ingredients?| fats?| rennet)?|rennet|enzymes)";
const SAFE = [
"(?:chicken|duck|turkey|hen|quail|goose|poultry)(?:'s)? eggs?(?: whites?| yolks?)?",
'(?:vegetable|vegan|vegetarian|veggie|mushroom|meatless|plant[- ]based|not?[- ](?:chicken|beef)|chickenless|beefless) (?:bouillon|broth|stock|consomme|suet|lard|tallow|fat|collagen)(?: cubes?| powder| base)?',
'(?:fish|marine|vegan|plant) collagen(?: peptides?| protein)?', '(?:fish|pin|small) bones?',
'(?:fish|walnut|pecan|almond|cashew|peanut|pistachio|macadamia|nut|sunflower(?: seed)?|pumpkin(?: seed)?|fruit|mango|avocado|tomato|surimi|white ?fish|tuna|salmon|cod|pollock|sea|melon|watermelon) meats?',
"steak-cut", "frank'?s'? red ?hot", "(?:wine|beer|brewer'?s?'?|distiller'?s?'?|champagne|sake) yeasts?", 'wine grapes?',
'(?:poly ?vinyl|fatty|wool) alcohols?', '(?:distilled )?alcohol vinegars?', 'vinegars? (?:made )?(?:from|of) (?:[a-z]+ )?(?:alcohol|wine|sherry)', '(?:(?:red|white|rice) )?wine (?:and|&|or) (?:balsamic|rice|cider|apple cider) vinegars?',
`(?:does not|doesn't|do not|don't|never|not) (?:contain|include|use|have)(?: any)? ${X}(?:(?:,|,? or|,? nor|,? and) ${X})*`, `(?:not|no) ${X}`,
'imitation (?:crab|lobster|shrimp|scallops?)(?: meat)?', 'enzymatic(?:ally)?',
].map(rx);
const SEAMEAT = rx('(?:shrimps?|prawns?|scallops?|conch|squid|crabs?|lobsters?|clams?|oysters?|mussels?|krill|crawfish|crayfish|langostinos?|abalone|octopus|snails?) meats?'); // the word "meat" says nothing there, the word before it does
const SLAUGHTER = 'Halal only when the animal was slaughtered the halal way. The label does not say.', DRINK = 'A drink with alcohol.', SEA = 'From the sea, but not a fish. Muslims differ on it.';
const NOT_MEAT = /^\s*(?:seasoning|spices?|sauce|style|mix|rub|flavou?r\w*|buns?|rolls?|relish|dill|pickles?|chips|helper|dressing)\b/i;
const OWN = [
[H, 'pork', 'Meat from a pig.', 'tonkotsu|chashu|char ?siu|porchetta|fat ?back|lardo|culatello|cotechino|trotters|ham hocks?|carne al pastor'],
[H, 'blood', 'Blood is haram.', "(?:(?:beef|bovine|pork|porcine|pig'?s?|chicken|dried|cow) )*blood(?: plasma| meal)?|(?:bovine |porcine |blood )plasma|ha?emoglobin|black pudding|morcilla", null, /^\s*oranges?\b/i],
[H, 'meat', SLAUGHTER, "(?:(?:wild|ground|dried|cooked|smoked|minced) )*(?:rabbit|elk|deer|reindeer|ostrich|emu|kangaroo|alligator|crocodile|capon|poussin|guinea fowl|fowl|hens?)(?: (?:meat|jerky|steaks?|fat))?|(?:camel|horse|buffalo|turtle|bear|moose|frog)[- ](?:meat|jerky|steaks?|legs?)|ground buffalo|giblets?|gizzards?|sweetbreads?|offal", null, /^\s*(?:of the|house)\b/i],
[H, 'meat', SLAUGHTER, 'goat(?: meat)?', null, /^\s*(?:'s|milk|cheese|butter|cream|yogurt|whey|kefir|dairy|gouda|cheddar|feta|brie|horn)/i],
[H, 'meat', SLAUGHTER, 'hamburgers?|cheeseburgers?|cheese ?steaks?|beef ?burgers?|gyros?(?: meat)?|shawarma|doner(?: kebab)?|kebabs?|kabobs?|barbacoa|birria|cecina|machaca|biltong|droewors|bresaola|demi[- ]glace|haggis|merguez|lap cheong|pemmican|carne(?: asada| seca)?|pollo|viande|boeuf|poulet|fleisch|rindfleisch|cold cuts|corned beef|spam', null, NOT_MEAT],
[H, 'pork', 'Meat from a pig.', 'schweinefleisch|schinken|saindoux|jambon|maiale|soppressata|sopressat[ao]|al pastor'],
[H, 'drink', DRINK, 'liquors?', /(?:chocolate|cocoa|cacao|steep|malt|coffee)\s+$/i],
[H, 'drink', DRINK, 'spirits?', /(?:distilled|neutral|grain|grape)\s+$/i, /^\s*vinegars?\b/i],
[H, 'drink', DRINK, 'malt beverages?', /non[- ]?alcoholic\s+$/i],
[H, 'drink', DRINK, "whisky|everclear|moonshine|rosolio|michiu|sauternes?|creme de (?:menthe|cacao|cassis|violette|noyaux|banane|mure)|irish cream|baileys|frangelico|chambord|sangria|mead|hard (?:seltzer|lemonade|kombucha)|shao ?xing|shao hsing|huangjiu|baijiu|shochu|makgeolli|arrack|ouzo|sambuca|pastis|pernod|anisette|cachaca|pisco|armagnac|calvados|zinfandel|sauternes|moscato|malbec|tempranillo|syrah|shiraz|brandied|advocaat|drambuie|galliano|jagermeister|guinness|bacardi|hennessy|jack daniel'?s|jim beam|cerveza|vino|kasu|(?:india |double |hazy |session )?ipa|india pale ale|hefeweizen|weissbier|weizenbier|doppelbock|dunkel|saison|gueuze|lambic|kriek|witbier|pilsener|home ?brew|craft (?:beer|brew)|bourbons|rums|tequilas|vodkas", null, /^\s*(?:flavou?r|vinegar|hops?|style|mustard)\w*/i],
[M, 'dough', '', 'proteases?|proteinases?|peptidases?|phospholipases?|trypsin|chymotrypsin|pancreatin|pancrelipase', /\b(?:papaya|pineapple|aspergillus|bacillus)\s+$/i],
[M, 'enzymes', '', 'coagulants?|coagulating enzymes?|curdling agents?', /\b(?:mineral|calcium|nigari|tofu|soy(?:bean)?|protein|glucose|magnesium|chloride|sulfate|as an?|\()\s*$/i],
[M, 'lipo', 'Made with enzymes. The label does not say where they come from.', 'lipolyzed(?: [a-z]+){0,2} (?:butter(?: ?fat| oil)?|cream|milk ?fat|milk)', /non[- ]\s*$/i],
[H, 'blood', 'Blood is haram.', '(?:bovine )?serum albumin|bovine serum|animal plasma|plasma proteins?'],
[D, 'other', 'Usually made with gelatin. The label does not say.', 'jell-?o', null, /^\s*(?:brand|flavou?r)/i],
[D, 'other', 'From an animal. The label does not say how it was made.', 'keratin|elastin'],
[D, 'soy', 'Brewing makes a little alcohol by itself. Scholars differ on it.', 'soysauce'],
[D, 'barrel', 'Aged in a barrel that held alcohol. The label does not say if any of it is left.', '(?:bourbon|whiske?y|scotch|rum|wine|brandy|tequila|cognac|sherry|beer)[- ](?:barrel|cask|oak)(?:s|ed)?(?:[- ]aged)?|aged in (?:[a-z]+ ){0,3}(?:bourbon|whiske?y|rum|wine|brandy|tequila|cognac|sherry) (?:barrels?|casks?)'],
[D, 'trace', 'The label says there is only a little alcohol in it.', '(?:less than|under|below|up to|maximum|max) \\d[\\d.]* ?%(?: [a-z]+){0,2} alcohol|traces?(?: amounts?)?(?: of)? alcohol|naturally occurring alcohol'],
[D, 'kombucha', 'A fermented drink. It holds a little alcohol by nature.', 'kombucha|kvass|tepache'],
[D, 'bitters', 'Mostly made with alcohol. The label does not say.', '(?:(?:aromatic|angostura|cocktail|orange) )*bitters'],
[D, 'vanilla', 'The taste of vanilla beans, pulled out with alcohol.', '(?:pure |natural )*(?:vanilla(?: beans?)? extractives?|extractives? of vanilla(?: beans?)?)'],
[D, 'sea', SEA, '(?:(?:dried|cooked|smoked) )*(?:clams?|shrimps?|prawns?|crabs?|crab ?meat|lobsters?|crawfish|crayfish|langoustines?|langostinos?|oysters?|mussels?|scallops?|squid|octopus|calamari|cuttlefish|abalone|conch|whelks?|krill|snails?|escargots?|sea cucumbers?|jelly ?fish|sea urchins?|cockles?|periwinkles?)(?: (?:meat|juice|extract|sauce|paste|powder|oil))?', /imitation\s+$/i, /^\s*(?:apples?|mushrooms?|crackers?|shells?|plants?|boil|seasoning)\b/i],
[D, 'insect', 'Made from insects. Scholars differ on it.', '(?:crickets?|mealworms?|grasshoppers?|chapulines|silkworms?|insects?)(?: (?:powder|flour|protein|larvae|pupae))?'],
[D, 'manteca', 'A fat that is often from a pig. The label does not say.', 'manteca', null, /^\s*(?:vegetal|de (?:cacao|cerdo|puerco|cacahuate))\b/i],
[D, 'other', 'Often from an animal. The label does not say.', 'chondroitin(?: sulfate)?|castoreum|civet|ambergris|musk|mincemeat|glandulars?'],
[D, 'other', 'Often made from shellfish. The label does not say.', 'glucosamine(?: (?:sulfate|hydrochloride|hcl))?'],
].map(([level, kind, why, words, before, behind]) => ({ level, kind, why, re: rx(words), before, behind }));
const ADJ = '(?:(?:organic|fresh|frozen|natural|all|boneless|bone[- ]in|skinless|skin[- ]on|raw|uncooked|cooked|fully|smoked|hickory|dried|aged|cured|uncured|seasoned|marinated|sliced|diced|chopped|shredded|pulled|ground|lean|whole|premium|usda|choice|prime|halved|braised|roasted|grilled|breaded|crispy|fried|grass[- ]fed|free[- ]range|sweet|dry|ruby|tawny|white|red|imported|domestic|mild|sharp|baby|low[- ]moisture|part[- ]skim|natural|and|&)[ -]+)*';
const alone = words => new RegExp(`^[^a-z]*${ADJ}(${words})[^a-z]*$`, 'i');
const ALONE = [
[H, 'meat', SLAUGHTER, 'buffalo|chuck|chops?|loins?|tenderloins?|(?:back |baby back |spare ?|short )?ribs|boudin|tasso|wagyu|kobe|angus|kidneys?|hearts?|tongues?|marrow|feet|wings?|wingettes?|drumm?ettes?|drumsticks?|thighs?|breasts?|drippings?|rendered fat|hocks?|partridge|hare|iberico|pata negra'],
[D, 'other', 'Mostly made with meat. The label does not say.', 'gravy|patties|tenders|nuggets|cutlets?|skins?|medallions|pate|casings?|menudo'],
[H, 'drink', DRINK, 'port|porter|bock|burgundy|chablis|claret|scotch|vin|cream sherry|michiu|curacao|blue curacao|cassis|cura\u00e7ao|spirits?'],
[M, 'cheese', 'Cheese is made with enzymes. The label does not say where they come from.', 'swiss|jack|comte|cheshire|lancashire|oaxaca|american|leicester|gloucester|quesadilla|piave|tomme|cantal|grana|chihuahua'],
].map(([level, kind, why, words]) => ({ level, kind, why, re: alone(words) }));
const TREATED = /^[^a-z]*(?:(?:ingredients?|contains?|containing|chicken|turkey|beef|pork|meat|ham|bacon)\b[ :]*)*(?:dry )?(?:cured?|rubbed|coated|marinated|basted|injected|brined|enhanced|glazed|breaded|battered|pre-?dusted|seasoned|based)[ -]*(?:with|in)\b/i;
const SOLUTION = /\b(?:up to|nte|with|contain(?:s|ing)?|exceed)\b[^.;,]{0,24}\d[\d.]* ?%[^.;,]{0,40}\b(?:solution|marinade|brine)\b|\bsolution ingredients?\b|^[^a-z]*solution\b|\b(?:added|basting|injected|marinade|seasoning|curing) solution\b/i;
const EXTRA = /\b(?:solution|brine|marinade|cure|curing|rub|seasoning|coating|glaze|breading|breader|batter|pre-?dust|injection)s?(?: mix| packet| blend)?\s*(?:ingredients?\W*)?$/i; // a heading: these are the parts of what was put on it
const CURING = /\b(?:sodium|potassium) ?nitr[ia]tes?\b|\be ?25[0-2]\b|\bcuring salts?\b/i, ADDED = /\b(?:(?:sodium|potassium) ?(?:lactate|diacetate|erythorbate|nitr[ia]te|(?:tri)?poly ?phosphates?|hexametaphosphate|phosphates?)|cultured celery|celery (?:juice )?(?:powder|concentrate)|celery juice|sodium tripoly ?phosphate)\b/i;
const BRINE = set('water salt sea sugar brown turbinado cane raw dextrose corn syrup solids honey maple molasses sodium potassium phosphate phosphates tripolyphosphate polyphosphate hexametaphosphate pyrophosphate acid lactate diacetate acetate chloride erythorbate ascorbate nitrite nitrate vinegar distilled white cultured celery juice powder natural flavor flavors flavoring flavorings smoke hickory hardwood smoked liquid spice spices garlic onion pepper black red paprika modified food starch potato tapioca carrageenan hydrolyzed soy soybean wheat protein yeast extract autolyzed rice flour lemon concentrate cherry caramel color solution contains containing contain less than the following and with for each one more added marinade gum xanthan maltodextrin monosodium glutamate propionate benzoate citrate citric turkey ham beef pork bacon organic pure ingredients broth isolate concentrated dried dehydrated monohydrate extractives oleoresin rosemary');
const FISHY = 'fish|salmon|tuna|cod|pollock|pollack|haddock|whiting|tilapia|catfish|swai|basa|trout|herrings?|mackerel|sardines?|anchov(?:y|ies)|halibut|flounder|sole|perch|pike|bass|snapper|mahi|swordfish|hake|carp|eel|roe|caviar|surimi|pangasius|whitefish|mullet|smelts?|sprats?|kippers?|lox|grouper|monkfish|cobia|barramundi|aku|bonito|sturgeon|sablefish|char|shrimps?|prawns?|crabs?|lobsters?|clams?|scallops?|squid|calamari|octopus|mussels?|oysters?';
const KEEPS = new RegExp(`\\b(?:${FISHY}|(?:whole |skim |nonfat |pasteurized |cultured )*(?:milk|cream)|cheese|eggs?|tofu|tempeh|seitan|(?:wheat|enriched|unbleached) flour|textured [a-z]+ (?:protein|flour)|daikon|radish)\\b`, 'i'); // foods that are cured or carry these salts themselves
const OTHER_FOOD = new RegExp(`\\b(?:${FISHY}|tofu|tempeh|seitan|mushrooms?|vegetables?|olives?|potato(?:es)?|onions?|cauliflower|broccoli|carrots?|peppers|tomato(?:es)?|beans?|chickpeas?|rice|pasta|noodles|nuts?|peanuts?|almonds?|cashews?|pecans?|walnuts?|pistachios?|raisins?|cranberries|dates|figs|seeds?|milk|eggs?|cheese|cucumbers?|cabbage|jackfruit|artichokes?|avocados?|corn|seaweed|pretzels?|plantains?)\\b`, 'i');
const GRAIN = set('malt malted malts barley wheat rye oats oat corn maize rice millet sorghum buckwheat grain grains spelt adjuncts grist select pale caramel roasted caramelized munich pilsner vienna crystal');
const BREWED = set('water filtered purified mineral spring carbonated hop hops yeast yeasts ale lager brewers koji aspergillus oryzae sugar sugars cane beet honey salt sea organic and or with contains contain ingredients may from extract extracts natural flavor flavors flavour color colour citric acid lactic ascorbic phosphoric carbon dioxide co2 sulfites sulphites sulfite metabisulfite potassium grapes grape must apple apples pear pears juice concentrate fruit cherries raspberries cranberries strawberries peach apricot orange peel coriander herbs spices syrup fructose glucose dextrose corn high enzymes enzyme glutinous sweet sticky steamed fermented starter puree one more of the an a hallertau citra cascade');
const NAMED = 'cheddar|chedder|mozzarella|mozarella|mozzarela|parmesan|parmesean|parmigiano(?:[- ]reggiano)?|(?:pecorino )?romano|pecorino|gouda|provolone|asiago|havarti|feta|brie|camembert|gorgonzola|roquefort|stilton|cheez(?: whiz)?|caciocavallo|scamorza|stracchino|taleggio|kefalotyri|kasseri|m[iy]zithra|bocconcini|reblochon|tilsit(?:er)?|(?:red )?leicester|(?:double )?gloucester|wensleydale|caerphilly|morbier|montasio|crescenza|robiola|quesillo|asadero|kashkaval|sulu?guni|a[ck]kawi|akawi|nabulsi|mimolette|grana padano|parmigiana|port salut|chevre|pepperjack|maasdam|bellavitano|manchega|shropshire|leerdammer|queso|muenster|monterey jack|monterrey jack|pepper ?jack|colby(?:[- ]jack)?|gruyere|emmental(?:er)?|manchego|edam|cotija|queso(?: (?:fresco|blanco|quesadilla|anejo|oaxaca|dip))?|halloumi|fontina|burrata|limburger|raclette|jarlsberg|boursin|velveeta|fromage|formaggio|cheesecake';
const YOUNG = 'cream cheese|neufchatel(?: cheese)?|cottage cheese|farmers?\'?s? cheese|ricotta(?: cheese)?|mascarpone(?: cheese)?|quark|paneer';
const CHEESE = rx(`(?:(?:sharp|mild|extra|aged|white|yellow|hard|shredded|grated|low[- ]moisture|part[- ]skim|pasteurized|process(?:ed)?|dried|dehydrated|natural|real|organic|nonfat|low[- ]fat|reduced[- ]fat|enzyme[- ]modified|goat|sheep|blue|bleu|swiss|american|jack|italian|mexican|string|granular|imitation|(?:${NAMED})(?:,? and|,| &)?) )*(?:${YOUNG}|cheeses?(?: powders?| curds?| crumbles| blend| product| food| sauce)?|${NAMED})(?: cheeses?(?: powder| product)?)?`);
const FRESH = new RegExp(`(?:${YOUNG})`, 'i');
const NOT_CHEESE = /(?:vegan|plant[- ]based|dairy[- ]free|non[- ]?dairy|cashew|almond|soy|tofu|nut|vegetarian|no|without|not|head)[- ]\s*$/i;
const NO_CHEESE_BEHIND = /^(?:[- ]free\b|\s*(?:cultures?|starter|cloth|beans?|enzymes?)\b)/i, TASTE = /^[- ]?\s*(?:flavou?r\w*|style|type|seasoning flavou?r)\b/i;
const FINE_INSIDE = new RegExp(`\\b${FINE}(?:[- ]+(?:derived|based|sourced?|produced|origin|type|grade|milk|clotting|coagulating|cheese|non[- ]gmo|organic|and|or|&|${FINE}))*[- ]+(?:rennets?|enzymes?|coagulants?|lipases?|chymosin|rennin|pepsin)`, 'i');
const MADE_FINE = new RegExp(`\\b(?:enzymes?|rennets?|cheeses?)(?: used| in this product)*(?: is| are|)(?: made| comes?| derived| produced|)(?: only|)(?: with| using| from| of|)(?: only|) ${FINE}(?: (?:sources?|origin|rennets?|enzymes?)|[^a-z]|$)`, 'i');
const SHORT = /(?:^|[^a-z])(?:[a-z]|no|nos|st|inc|co|ltd|vit|approx|var|spp?|min|max|oz|lb|dr)$/i;
const stop = (t, i) => t[i] === '.' && !/\d/.test(t[i + 1] || '') && !SHORT.test(t.slice(Math.max(0, i - 8), i)); // not in 0.5, not in "No. 40"
function parse(t, s, e) {
const top = { kids: [], name: '', s, e }, all = [], x = t.slice(s, e).trim();
const lines = (x.match(/[,;]/g) || []).length < 2 && /\n/.test(x); // one ingredient on every line
let box = top, item = null, head = null, early = false, opened = false;
const begin = i => { item = { s: i, e, kids: [], name: '', up: box, head }; box.kids.push(item); all.push(item); };
for (let i = s; i < e; i++) {
const c = t[i];
if (c === '(' || c === '[') {
opened = true;
if (!item) begin(i);
item.shut = undefined; item.open = i; box = item; item = head = null;
} else if (c === ')' || c === ']') {
if (item) item.e = i;
if (box === top) { early = early || !opened; continue; }
box.shut = i; item = box; item.name += ' '; item.e = e; box = item.up; head = item.head;
} else if (c === ',' || c === ';' || (c === '\n' && lines) || stop(t, i)) {
if (item) item.e = i;
item = null;
if (c !== ',') head = null;
} else if (c === ':' && item) { item.e = i; head = item; item = null; }
else if (item) item.name += c;
else if (/[0-9a-z<%*]/i.test(c)) { begin(i); item.name = c; }
}
for (const n of all) n.name = n.name.replace(/\s+/g, ' ').trim();
return { top, all, early, left: box !== top, from: box.open };
}
const closed = n => n.open !== undefined && n.shut !== undefined;
function within(n, re) { for (let x = n && n.up; x && x.up; x = x.up) if (closed(x) && re.test(x.name)) return true; return false; }
function halal(n) {
for (let x = n, first = true; x && x.up; x = x.up, first = false) {
if (!first && !closed(x)) return false; // nobody knows where an open bracket ends
if (says(x.name) || x.kids.some(k => (first ? says : only)(k.name)) || (x.head && says(x.head.name))) return true;
}
return false;
}
const foods = (t, n) => { const w = tokens(n.name, 0, n.name.length).filter(x => x.w.length > 2); return w.length > 0 && w.length < 12 && w.some(x => FOOD.has(x.w) || STRICT[x.w] || FOOD.has(x.w.replace(/s$/, ''))) && w.filter(x => known(x.w)).length * 2 >= w.length && !/\d\s?(?:g|mg|mcg)\b/i.test(n.name); };
function looks(t, z, least) {
const all = parse(t, z.s, z.e).all.filter(n => /[a-z]{2}/i.test(n.name)), good = all.filter(n => foods(t, n)).length;
return good >= Math.min(least, all.length) && good * 3 >= all.length && good > 0;
}
function strange(t, s, e) { // another language: more of its words than English ones
let en = 0, no = 0;
for (const x of tokens(t, s, e)) if (ABROAD.has(x.w)) no++; else if (x.w.length > 2 && known(x.w)) en++;
return (no > 2 && no >= en * .6) || (no > 1 && no > en);
}
function places(t) {
const marks = [];
each(HEADS, t, (s, e) => {
const behind = t.slice(e, e + 40), before = t.slice(Math.max(0, s - 90), s), colon = /^\s*(?:\([^)]{0,30}\)\s*)?[:;]/.exec(behind);
if (/(?:following|these|other|natural|bioengineered|contains?|of|and|or|with|the)\s+$/i.test(before) || !(colon || (/(?:^|[\n.)\]:;])\s*$/.test(before) && /^\s*[.-]?\s+(?!(?:are|is|used|that|which|from|may|in|and|or|of|for|with|to|not|on|we)\b)[a-z(]/i.test(behind)))) return;
const title = /[^\n.,;:)\]]*$/.exec(before)[0].length; // "Beef Patty Ingredients:" is a title, not the end of the list before it
marks.push({ at: s - (title < 60 ? title : 0), to: e + (colon ? colon[0].length : /^\s*[.-]?/.exec(behind)[0].length), kind: 'list' });
});
each(STOP, t, (s, e) => marks.push({ at: s, to: e, kind: 'other' }));
each(COOK, t, (s, e) => marks.push({ at: s, to: e, kind: 'cook' }));
each(TALK, t, (s, e) => { if (/(?:^|[\n.:;!?)\]*]) *$/.test(t.slice(Math.max(0, s - 12), s))) marks.push({ at: s, to: e, kind: 'cook' }); });
marks.sort((a, b) => a.at - b.at || b.to - a.to);
const out = [];
let from = 0, kind = 'free';
for (const m of [...marks, { at: t.length, to: t.length }]) {
if (m.at < from) continue;
if (/[a-z]/i.test(t.slice(from, m.at))) out.push({ s: from, e: m.at, kind, opened: kind !== 'free', shut: m.at < t.length });
from = m.to; kind = m.kind;
}
const headed = out.some(z => z.kind === 'list');
for (const z of out) z.list = z.kind === 'list' || (z.kind === 'cook' ? /\([^()]{3,},[^()]+\)|\d ?% or less/i.test(t.slice(z.s, z.e)) && looks(t, z, 3) : looks(t, z, headed || z.kind === 'other' ? 3 : 2));
const parts = [];
for (const z of out) {
if (!z.list) { parts.push(z); continue; }
const ends = [];
for (let i = z.s; i < z.e; i++) if (t[i] === '\n' || stop(t, i)) ends.push(i + 1);
let s = z.s, last = null;
for (const e of [...ends, z.e]) {
if (e <= s) continue;
const far = tokens(t, s, e).length < 3 && last ? !!last.far : strange(t, s, e);
if (last && !!last.far === far) last.e = e;
else { if (last) last.shut = true; parts.push(last = { s, e, list: !far, far, kind: z.kind, opened: s > z.s || z.opened, shut: false }); }
s = e;
}
if (last) last.shut = z.shut;
}
return parts;
}
const ALL = ` ${[...FOOD, ...SAID, ...Object.keys(STRICT)].join(' ')} `;
const starts = w => w.length > 1 && !known(w) && ALL.includes(` ${w.toLowerCase()}`), finishes = w => w.length > 1 && !known(w) && ALL.includes(`${w.toLowerCase()} `);
const MORE = set('and or of with contains containing contain less than the to for from as by in natural artificial sodium modified hydrogenated partially enriched organic citric ascorbic folic lactic malic tartaric fumaric phosphoric sorbic acetic red yellow high vitamin mono monosodium disodium dicalcium tricalcium trisodium tetrasodium dipotassium baking reduced nonfat unbleached hydrolyzed invert non');
function broken(t, z, tree) {
const x = t.slice(z.s, z.e), end = x.trimEnd(), last = /[a-z]+$/i.exec(end), first = /^\W*([a-z]+)/i.exec(x);
if (/\.\.\.|\betc\b/i.test(x)) return true;
if (!z.shut && !/\.[\s,;]*$|[*+^\u2020\u2021]\s*(?:(?:certified|indicates|denotes|=|are|is)\s*)*organic$/i.test(end)) {
if (/[,;:(\[&\/-]$/.test(end) || (last && (MORE.has(last[0].toLowerCase()) || starts(last[0])))) return true;
if (tree.left && !/[)\]][^)\]]{40}/.test(t.slice(tree.from, z.e))) return true; // a bracket that never closes, unless somebody just forgot to close it
}
if (!z.opened && (/^\s*[,;)\]&\/]/.test(x) || tree.early || (first && finishes(first[1])))) return true;
const rows = x.split('\n').filter(l => /[a-z]/i.test(l)); // the picture ends in the middle of the words
return rows.length > 1 && rows.some((l, i) => {
const a = /[a-z]+$/i.exec(l.trimEnd()), b = /^\s*([a-z]+)/i.exec(l);
return (i < rows.length - 1 && a && starts(a[0])) || (i > 0 && b && finishes(b[1]));
});
}
function remarks(t) { // "may contain", "made in a facility": what comes behind, to the end of the sentence
const out = [];
each(NOTE, t, (s, e, w) => {
let i = e, depth = 0;
for (; i < t.length; i++) {
const c = t[i];
if (c === '(' || c === '[') { // "... also handles nuts, marshmallows (corn syrup, gelatin)": this bracket is an ingredient again
const inner = /^[^()\[\]]*/.exec(t.slice(i + 1))[0], from = Math.max(t.lastIndexOf(',', i), t.lastIndexOf(';', i), t.lastIndexOf('\n', i), e);
if (/,/.test(inner) && !depth && !tokens(inner, 0, inner.length).every(x => HANDLED.test(x.w))) { i = from; break; }
depth++;
} else if (c === ':' && !depth && /[a-z]/i.test(t.slice(e, i)) && !/(?:following|process(?:es|ed|ing)?|contain(?:s|ing)?|handl(?:es?|ing)|allergens?|of|products?|uses?|with|ingredients?|manufactures?|packages?|packs?)\s*$/i.test(t.slice(e, i))) { i = Math.max(t.lastIndexOf(',', i), t.lastIndexOf('\n', i), e); break; }
if ((c === ')' || c === ']') && --depth < 0) break;
else if (c === ';' || stop(t, i) || (c === '\n' && /^\s*(?:ingredients?|contains?|made|distributed|manufactured|packed)\b/i.test(t.slice(i, i + 40)))) break;
}
const before = t.slice(0, s), open = (before.match(/[([]/g) || []).length > (before.match(/[)\]]/g) || []).length;
const may = /^(?:may|might|could)/i.test(w);
out.push({ s: e, e: i, say: !may ? 'factory' : open || /^\s*:?\s*(?:one|any|some)\b[^.;]{0,16}\bof\b/i.test(t.slice(e, e + 40)) ? 'part' : 'may' });
});
return out;
}
const KIND = { gelatin: 'gelatin', 'kosher-gelatin': 'gelatin', collagen: 'gelatin', animal: 'meat', pork: 'pork', 'poultry-bacon': 'meat', lard: 'pork', tallow: 'meat', beef: 'meat', chicken: 'meat', lamb: 'meat', deli: 'meat', broth: 'meat',
wine: 'drink', alcohol: 'alcohol', 'cheese-enzymes': 'enzymes', enzymes: 'dough', carmine: 'carmine', shellac: 'shellac', 'vanilla-extract': 'vanilla', extracts: 'extract', 'drink-flavor': 'dflavor', 'free-wine': 'free',
'meat-flavor': 'mflavor', 'sea-broth': 'sea', 'soy-sauce': 'soy', 'halal-meat': 'halal', 'halal-gelatin': 'halal' };
const BASE = { gelatin: H, meat: H, pork: H, blood: H, drink: H, alcohol: H, enzymes: M, dough: DOUGH, cheese: M, lipo: M };
const WHY = { cheese: 'Cheese is made with enzymes. The label does not say where they come from.', cflavor: 'The label calls this a flavor. It does not say if real cheese is in it.', alcohol: 'It carries the flavor. The label does not say how much stays in the food.',
marsh: 'Most marshmallows are made with gelatin. The label does not list what is in these.', gummy: 'Most gummies are made with gelatin. The label does not list what is in these.', soy: 'These are the parts of a brewed soy sauce. Brewing makes a little alcohol by itself.',
brew: 'These are the parts of a brewed drink. The label does not say if alcohol is in it.',
may: 'The label says it may contain this. It is not listed as an ingredient.', factory: 'The label says the factory also handles this. It is not listed as an ingredient.', claim: 'The pack says halal, but the list names no halal source for this.' };
const TELL = {
carmine: w => `the ${w}, a red color made from insects`, shellac: w => `the ${w}, a shiny coat made from the resin of an insect`, vanilla: w => `the ${w}, which is made with alcohol`,
extract: w => `the ${w}. Extracts like this are often made with alcohol`, dflavor: w => `the ${w}. The label does not say if alcohol is in it`, mflavor: w => `the ${w}. The label does not say if real meat is in it`,
cflavor: w => `the ${w}. The label does not say if real cheese is in it`, soy: w => `the ${w}. Brewing makes a little alcohol by itself`, soylist: () => 'the brewing. A brewed soy sauce makes a little alcohol by itself', brew: () => 'the brewing. These are the parts of a beer or a wine, and the label does not say if alcohol is in it', sea: w => `the ${w}. Muslims differ on shellfish`,
insect: w => `the ${w}. Scholars differ on insects`, free: w => `the ${w}. A trace of alcohol can stay in it`, alcohol: () => 'the alcohol that carries the flavor', trace: () => 'the alcohol. The label says there is only a little', barrel: w => `the ${w}. The barrel held alcohol before`,
kombucha: w => `the ${w}. It holds a little alcohol by nature`, marsh: w => `the ${w}. Most are made with gelatin, and the label does not say`, gummy: w => `the ${w}. Most are made with gelatin, and the label does not say`,
claim: w => `the halal mark. The list itself names no halal source for the ${w}`,
};
function name(h) { // the word as it can stand in a sentence
const x = h.text.replace(/\s+/g, ' ').trim(), own = x.replace(/\s*[(\[].*$/, '').toLowerCase(), from = [PIG, /\b(?:beef|bovine|cows?|cattle)\b/i, /\bchicken\b/i, /\bfish\b/i].findIndex(r => r.test(x.slice(own.length)));
return from > -1 && !LAND.test(own) ? `${['pork', 'beef', 'chicken', 'fish'][from]} ${own}` : own;
}
function sentence(top, hits) {
const kinds = [...new Set(hits.map(h => h.kind))], of = k => hits.filter(h => h.kind === k), two = hs => { const w = [...new Set(hs.map(name))]; return w.filter(a => !w.some(b => b !== a && b.includes(a) && w.indexOf(b) < w.indexOf(a))).slice(0, 2).join(' and '); };
if (top === H) {
const pig = of('pork'), drink = [...of('drink'), ...of('alcohol')], rest = hits.filter(h => h.kind !== 'pork' && h.kind !== 'drink' && h.kind !== 'alcohol' && h.kind !== 'blood');
if (pig.length) return `It lists ${two([...pig, ...drink, ...rest])}.`;
if (of('blood').length) return `It lists ${two([...of('blood'), ...rest])}.`;
if (drink.length) return rest.length ? `It lists ${two([rest[0], drink[0]])}.` : `It lists ${two(drink)} as an ingredient.`;
return `It lists ${two(rest)} and names no halal source.`;
}
if (top === M) {
const e = [...of('enzymes'), ...of('dough')], w = e.length && /rennet/i.test(e[0].text) ? 'rennet' : e.length && !/enzyme/i.test(e[0].text) ? name(e[0]) : 'enzymes';
if (of('enzymes').length) return `The cheese has ${w} with no source named.`;
if (of('cheese').length || of('lipo').length) return `It lists ${two([...of('cheese'), ...of('lipo')])} and does not name the source of its enzymes.`;
return `It lists ${w} with no source named.`;
}
const plain = hits.filter(h => !h.note);
if (!plain.length) return hits[0].note === 'may' ? `The label says it may contain ${two(hits)}.` : `The label says the factory also handles ${two(hits)}.`;
if (kinds.length === 1 || plain.every(h => h.kind === plain[0].kind)) return `It depends on ${TELL[plain[0].kind] ? TELL[plain[0].kind](two(plain)) : `the ${two(plain)}. The label does not say what it is made from`}.`;
const firsts = [...new Set(plain.map(h => h.kind))].slice(0, 2).map(k => plain.find(h => h.kind === k));
return `It depends on the ${firsts.map(h => (h.kind === 'claim' ? 'halal mark' : name(h))).join(' and the ')}.`;
}
return function autoAnswer(text) {
const { t, at } = read(String(text ?? ''));
const none = (why, line, count = 0) => ({ answer: null, line: SAY[line || why], deciders: [], none: why, count });
const far = (t.match(/[\u0370-\u1cff\u3040-\ud7af]/g) || []).length, latin = (t.match(/[a-z]/gi) || []).length;
if (latin < 2 || !/[a-z]{2}/i.test(t)) return none(far > 3 ? 'language' : 'empty');
const zones = places(t), lists = zones.filter(z => z.list);
if (!lists.length) {
if (zones.some(z => z.far || strange(t, z.s, z.e)) || (far > 7 && far * 2 > latin)) return none('language');
return parse(t, 0, t.length).all.filter(n => /[a-z]{2}/i.test(n.name)).length > 3 ? none('cut', 'blur') : none('empty', latin > 3 ? 'lost' : '');
}
const notes = remarks(t), skip = [], nodes = [];
SAFE.forEach(re => each(re, t, (s, e) => skip.push([s, e])));
each(SEAMEAT, t, (s, e, w) => skip.push([s + w.toLowerCase().lastIndexOf('meat'), e]));
const talk = []; // "Contains: milk, soy."
each(ALLERGY, t, (s, e) => talk.push([s, e]));
for (const z of zones) { z.tree = parse(t, z.s, z.e); for (const n of z.tree.all) { n.zone = z; nodes.push(n); } }
const leaf = i => { let n = null; for (const x of nodes) if (x.s <= i && i < x.e) n = x; return n; };
const said = s => (notes.filter(x => s >= x.s && s < x.e).pop() || { say: '' }).say;
const lone = w => { const f = findWords(w)[0]; return f && !f.factory && f.line ? f.line : 'The label does not say more about this.'; }; // words.js takes everything behind "sesame oil" for a note about the factory
let hits = [];
const add = (s, e, kind, why, more) => { if (!skip.some(x => s >= x[0] && e <= x[1])) hits.push({ s, e, kind, why, text: t.slice(s, e), n: leaf(s), ...more }); };
for (const f of findWords(t)) if (KIND[f.id]) add(f.s, f.e, KIND[f.id], f.factory ? lone(t.slice(f.s, f.e)) : f.line, { id: f.id, note: said(f.s) });
for (const o of OWN) {
each(o.re, t, (s, e, w) => {
if ((o.before && o.before.test(t.slice(Math.max(0, s - 30), s))) || (o.behind && o.behind.test(t.slice(e, e + 24)))) return;
if (o.kind === 'trace') hits = hits.filter(h => !(h.kind === 'alcohol' && h.s >= s && h.e <= e));
add(s, e, o.kind, o.why, { note: said(s) });
if (o.kind === 'barrel') skip.push([s, e]);
});
}
for (const n of nodes) { // an ingredient that is nothing but this word
if (n.kids.length || nodes.some(x => x.head === n)) continue;
for (const o of ALONE) { const m = o.re.exec(t.slice(n.s, n.open ?? n.e)); if (m) { const s = n.s + m[0].toLowerCase().lastIndexOf(m[1].toLowerCase()); add(s, s + m[1].length, o.kind, o.why, { note: said(s) }); } }
}
hits = hits.filter(h => h.kind === 'barrel' || !skip.some(x => h.s >= x[0] && h.e <= x[1]));
each(CHEESE, t, (s, e) => {
const before = t.slice(Math.max(0, s - 24), s), behind = t.slice(e, e + 24);
if (NO_CHEESE_BEHIND.test(behind) || NOT_CHEESE.test(before) || said(s)) return;
const taste = TASTE.test(behind);
if (!taste || !/imitation/i.test(t.slice(s, e))) add(s, e, taste ? 'cflavor' : 'cheese', taste ? WHY.cflavor : WHY.cheese, { note: '' });
});
each(rx('(?:(?:mini|miniature|dried|dehydrated|freeze[- ]dried|toasted|colored) )*(?:marsh ?mallows?|marshmellows?)(?: bits| pieces)?'), t, (s, e) => {
const n = leaf(s);
if (!/^\s*(?:root|creme|cream|fluff|flavou?r\w*|extract|leaf)\b/i.test(t.slice(e, e + 16)) && !NOT_CHEESE.test(t.slice(Math.max(0, s - 24), s)) && !said(s) && !(n && (n.kids.length || n.head))) add(s, e, 'marsh', WHY.marsh);
});
each(rx('gumm(?:y|ies|i)(?: (?:bears?|worms?|candy|candies|rings?|bits|pieces))?'), t, (s, e) => {
const n = leaf(s);
if (!/^\s*flavou?r/i.test(t.slice(e, e + 16)) && !NOT_CHEESE.test(t.slice(Math.max(0, s - 24), s)) && !said(s) && !(n && (n.kids.length || n.head))) add(s, e, 'gummy', WHY.gummy);
});
const main = lists.map(z => t.slice(z.s, z.e)).join(' ');
if (/\bsoy/i.test(main) && /\bwheat\b/i.test(main) && /\bsalt\b/i.test(main) && tokens(main, 0, main.length).every(x => /^(?:organic|filtered|purified|whole|defatted|non|gmo|sea|and|water|soy|soya|beans?|soybeans?|wheat|salt|contains?|koji|aspergillus|alcohol)$/.test(x.w))) each(rx('soy(?:a|beans?)?'), t, (s, e) => { if (!talk.some(x => s >= x[0] && s < x[1])) add(s, e, 'soylist', WHY.soy); });
const brews = (s, e) => {
const x = t.slice(s, e), w = tokens(x, 0, x.length).filter(y => y.w.length > 2 && !/^\d/.test(y.w)).map(y => y.w), any = (...l) => l.some(y => w.includes(y));
if (w.length < 2 || w.length > 60 || /flour|bread|non[- ]?alcoholic|alcohol[- ]free|vinegar/i.test(x)) return '';
if (any('hops', 'hop') && any('malt', 'malted', 'barley', 'sorghum') && w.filter(y => !BREWED.has(y) && !GRAIN.has(y)).length * 4 <= w.length) return 'hops?';
if (!w.every(y => BREWED.has(y) || GRAIN.has(y))) return '';
if (any('rice') && any('koji', 'yeast', 'aspergillus') && any('water') && !any('wheat', 'corn', 'oats', 'rye', 'barley')) return 'koji|yeast|aspergillus(?: oryzae)?';
if (any('grapes', 'grape', 'must', 'apple', 'apples', 'pear', 'pears', 'honey', 'juice', 'fruit', 'cherries') && any('yeast') && !any('rice', 'corn', 'wheat', 'oats', 'rye', 'barley', 'malt')) return 'yeast';
return '';
};
for (const [s, e] of [...lists.map(z => [z.s, z.e]), ...nodes.filter(n => n.kids.length > 1 && n.shut).map(n => [n.open + 1, n.shut])]) {
const what = brews(s, e);
if (what) each(rx(what), t.slice(s, e), (a, b) => { if (!hits.some(h => h.kind === 'brew' && h.s === s + a)) add(s + a, s + b, 'brew', WHY.brew, { note: '' }); });
}
let claim = false;
each(rx('halal|zabihah?|dhabihah?'), t, (s, e) => {
const n = leaf(s);
if (UNHALAL.test(t.slice(Math.max(0, s - 30), e))) return;
if (!n || !n.zone.list || !(hits.some(h => h.n === n || (n.up && h.n === n.up)) || n.kids.length || n.head)) claim = true;
});
const fine = MADE_FINE.test(t), blessed = [];
const turn = (h, kind, why) => { h.kind = kind; h.why = why; return D; };
function judge(h) {
const n = h.n, z = n && n.zone, k = h.kind, before = t.slice(Math.max(0, h.s - 60), h.s), inner = n ? n.kids.map(x => x.name).join(', ') : '';
if (!z) return '';
if (z.far) { if (BASE[k] !== H || /\b(?:sans|sin|ohne|senza|sem|zonder|uten|utan|aucune?|no contiene)\s+(?:[a-z]+\s+){0,2}$/i.test(before)) return ''; }
else if (!z.list && (z.kind === 'cook' || /^turkey$/i.test(h.text) || /[a-z]/i.test(n.name.toLowerCase().replace(h.text.toLowerCase().replace(/\s+/g, ' '), '')))) return ''; // beside the list a word counts only when it stands alone
if (h.note === 'factory') return k === 'pork' ? turn(h, k, WHY.factory) : '';
if (h.note === 'may') return BASE[k] === H ? turn(h, k, WHY.may) : '';
h.note = '';
if (k === 'halal') {
if (UNHALAL.test(before.slice(-12) + h.text)) { h.kind = 'meat'; h.why = SLAUGHTER; return H; }
blessed.push(h); return '';
}
if (k === 'gelatin') {
const all = `${h.text} ${n.name} ${inner}`;
if (FISH.test(all) && !LAND.test(all)) return '';
if (PIG.test(h.text) || PIG.test(inner)) { h.kind = 'pork'; return H; }
}
if (k === 'gelatin' || k === 'meat') {
if (/^turkey$/i.test(h.text) && n.up && /\b(?:figs?|apricots?|hazelnuts?|raisins?|sultanas?|pistachios?|olives?|imported|origin)\b/i.test(n.up.name)) return ''; // the country
if (/broth|stock|bouillon/i.test(h.text) && !LAND.test(h.text) && /\b(?:vegetables?|mushrooms?)\b/i.test(inner) && !LAND.test(inner)) return '';
if (halal(n)) { blessed.push(h); return ''; }
return claim ? turn(h, 'claim', WHY.claim) : H;
}
if (k === 'enzymes' || k === 'dough') {
const right = n.open !== undefined && n.open >= h.e, close = right && !/[a-z]/i.test(t.slice(h.e, n.open)); // the bracket belongs to this word only when it stands right behind it
const own = t.slice(h.e, right && !close ? n.open : n.e), lead = /(?:^|[,;:(\[.])([^,;:(\[.]*)$/.exec(before)[1], bare = `${lead} ${h.text}, ${own}`.replace(/non[- ]?animals?|animal[- ]free/gi, '');
const mark = /^\s*([*\u2020\u2021^+]{1,3})/.exec(t.slice(h.e, h.e + 5));
if (!h.why) h.why = 'Enzymes can come from animals. The label does not say where these come from.';
if (halal(n) || fine) return '';
if (LAND.test(bare) && !/\bnot? /i.test(own)) { h.why = 'The label says this comes from an animal. It names no halal source.'; h.kind = 'meat'; return claim ? turn(h, 'claim', WHY.claim) : H; }
if (BEFORE.test(before) || BEHIND.test(own) || (mark && FOOTNOTE(mark[1]).test(t.slice(h.e + mark[0].length))) || (close && n.kids.length && n.kids.every(x => FINE_ENZYME.test(x.name)))) return '';
return claim ? turn(h, 'claim', WHY.claim) : BASE[k];
}
if (k === 'alcohol' || k === 'drink') {
if (n.up && closed(n.up) && /vinegar/i.test(n.up.name)) return '';
return k === 'alcohol' && within(n, /\b(?:extracts?|extractives?|flavou?r\w*|vanilla)\b/i) ? turn(h, k, WHY.alcohol) : H;
}
if (k === 'extract' && /coffee/i.test(h.text)) return '';
if (k === 'sea' && /^(?:dried )?(?:fish|anchovy|bonito|dashi)\b/i.test(h.text)) return '';
if (k === 'vanilla' && /alcohol[- ]?free\s+$/i.test(before)) return '';
if (BASE[k]) return BASE[k];
return halal(n) ? '' : D;
}
const cheeses = hits.filter(h => h.kind === 'cheese' && h.n && h.n.zone.list), others = hits.filter(h => h.kind !== 'cheese');
for (const h of others) h.level = judge(h);
for (const h of cheeses) {
const n = h.n, mine = x => { for (let y = x; y; y = y.up) if (y === n || y.head === n) return true; return false; }, own = n.kids.length || nodes.some(x => x.head === n);
const inside = `${t.slice(h.e, n.e)} ${nodes.filter(x => x.head === n).map(x => t.slice(x.s, x.e)).join(', ')}`;
if (cheeses.some(x => x !== h && x.n !== n && mine(x.n)) || fine || halal(n)) h.level = '';
else if (others.some(x => (x.kind === 'enzymes' || x.kind === 'dough' || /animal/.test(x.why)) && x.s > h.s && mine(x.n) && x.level)) h.level = '';
else if (FINE_INSIDE.test(inside) || [...inside.matchAll(/(?:rennets?|enzymes?|coagulants?)/gi)].some(m => BEHIND.test(inside.slice(m.index + m[0].length))) || others.some(x => (x.kind === 'enzymes' || x.kind === 'dough') && x.s > h.s && mine(x.n) && x.n.zone.list)) h.level = ''; // its enzymes are named and fine
else if (own && (FRESH.test(h.text) || /imitation/i.test(h.text))) h.level = '';
else h.level = claim ? turn(h, 'claim', WHY.claim) : M;
}
hits = [...others, ...cheeses].filter(h => h.level).sort((a, b) => a.s - b.s || b.e - a.e);
hits = hits.filter(h => !hits.some(x => x !== h && x.s < h.e && x.e > h.s && (RANK[x.level] > RANK[h.level] || (x.level === h.level && (x.e - x.s > h.e - h.s || (x.e - x.s === h.e - h.s && hits.indexOf(x) < hits.indexOf(h)))))));
let count = 0, all = 0, odd = 0, foreign = 0, cut = false;
const unsure = [];
lists.forEach((z, i) => {
const done = talk.find(x => x[0] >= z.s && x[0] < z.e && x[0] > z.s + 2), end = done ? done[0] : z.e, free = s => s < end && !notes.some(x => s >= x.s && s < x.e);
for (const n of z.tree.all) if (free(n.s)) { // "salt and pepper" are two, "natural and artificial flavors" is one
const parts = n.name.split(/\s(?:and|&|in|with|plus|or)\s/i).filter(x => tokens(x, 0, x.length).some(y => FOOD.has(y.w) || FOOD.has(y.w.replace(/s$/, '')) || STRICT[y.w])).length;
count += parts || (tokens(n.name, 0, n.name.length).some(y => y.w.length > 2 && !SAID.has(y.w) && !/^\d/.test(y.w)) ? 1 : 0);
}
const w = tokens(t, z.s, z.e).filter(x => free(x.s));
w.forEach((x, j) => {
const next = w[j + 1], pair = next && /^\s+$/.test(t.slice(x.e, next.s)) && x.w.length < 8 && next.w.length < 8 && (!known(x.w) || !known(next.w)) && STRICT[x.w + next.w] ? x.w + next.w : '', like = pair || near(x.w);
if (like) unsure.push({ word: pair ? t.slice(x.s, next.e) : t.slice(x.s, x.e), level: STRICT[like] });
if (x.w.length < 3 || /^\d/.test(x.w)) return;
all++;
if (ABROAD.has(x.w)) { odd++; foreign++; } else if (!known(x.w) && !(x.w.length > 6 && CHEMICAL.test(x.w))) odd++;
});
if (done) z.shut = true;
if (broken(t, { ...z, e: end }, done ? parse(t, z.s, end) : z.tree)) z.cut = cut = true;
if (i && !z.list) z.opened = true;
});
if (count < 2) return none(foreign > 1 && foreign * 2 >= all ? 'language' : 'short', '', count);
if (foreign > 2 && foreign * 2 >= all) return none('language', '', count);
const whole = h => { // on a cut list only a word that surely ended counts
const z = h.n.zone, end = t.slice(0, z.e).trimEnd().length;
return !z.cut || (h.e < end && !(h.n.open !== undefined && h.n.shut === undefined && h.n.open >= h.s) && !(h.n.up && h.n.up.up && !closed(h.n.up) && /halal/i.test(h.n.up.name)));
};
const give = level => {
const mine = hits.filter(h => h.level === level && (!cut || whole(h)));
return { answer: level, line: sentence(level, mine), deciders: mine.map(h => { const s = at[h.s], e = at[h.e - 1] + 1, own = text.slice(s, e); return { word: (/[\n\r]/.test(own) || HIDDEN.test(own) ? h.text : own).replace(/\s+/g, ' ').trim(), start: s, end: e, why: h.why }; }), none: null, count };
};
if (hits.some(h => h.level === H && (!cut || whole(h)))) return give(H);
if (cut) return none('cut', '', count);
const title = z => /[^\n.;)\]]*$/.exec(t.slice(Math.max(0, z.s - 90), z.s))[0];
const bare = z => {
const x = t.slice(z.s, z.e).replace(/\n/g, ' '), m = TREATED.exec(x) || SOLUTION.exec(x);
if (m && !OTHER_FOOD.test(`${title(z)} ${x.slice(0, m.index)}`)) return true;
if (CURING.test(x) && !KEEPS.test(x)) return true;
return /\bwater\b/i.test(x) && ADDED.test(x) && tokens(x, 0, x.length).every(y => y.w.length < 3 || /^\d/.test(y.w) || BRINE.has(y.w));
};
if (lists.some(bare) || lists.every(z => EXTRA.test(title(z)) && !OTHER_FOOD.test(title(z)))) return none('cut', 'brine', count);
const top = [M, D].find(l => hits.some(h => h.level === l)) || '', worry = unsure.find(x => RANK[x.level] > (RANK[top] || 0));
if (worry) return { ...none('cut', '', count), line: `We cannot read one word for sure: \u201c${worry.word.replace(/\s+/g, ' ')}\u201d. Look at it on the pack and type it in.` };
if (odd > all * (top ? .4 : .2)) return none(foreign * 2 > odd ? 'language' : 'cut', foreign * 2 > odd ? '' : 'blur', count);
if (top) return give(top);
const meat = [...new Set(blessed.map(h => name(h).replace(/\b(?:halal|zabihah?|certified)\s*/g, '').trim()).filter(Boolean))].slice(0, 2).join(' and ');
return { answer: 'HALAL', line: `Nothing haram is listed.${meat ? ` The label calls its ${meat} halal.` : ''}`, deciders: [], none: null, count };
};
})();
return autoAnswer;
};
