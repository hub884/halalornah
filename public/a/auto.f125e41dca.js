export const makeAuto = (findWords, gtin, plain) => ({ ...(() => {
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
acidpyrophosphate acids acini ackee ackees acting ada adenosine adipate adipic administered adobo adzuki aestivum agar agaricus agave ahi ahoy aicd aioli aji ajwain ala alalunga alanine
albacares albacore albumen albumin alcoholic aldehyde aleppo alfalfa alfredo algae algal algin alginate alkal alkalai alkalij alkaline alkall allspice allulose allura almond almondmilk
almonds aloe alpha alphatocopherol alphonso alpina alt alum aluminate aluminium aluminosilicate amaranth amaretti amarillo amber amberjack amfissa amidated amino amla ammonia ammonium
amorphous amylase amylolytic anaheim anasazi anatto ancho anchovies anchovy ancient angelica angus anise annato annatto anthocyanin anthocyanins anticake antifoam antifoaming antioxident
antisticking apo apocarotenal apple apples applesauce applewood apricot apricots aprx aquafaba aquamin aquaresin aqueous arabic arabica arbequina arbol arborio argentina arginate arginine
arils aronia arriba arrowroot artficial arthur artiacial artichoke artichokes articial artifcial artifical artificialflavor arugula asafetida asafoetida ascorbate ascorbic ascorbicacid
ascorbyl ash ashwagandha asorbic asparagus aspartame aspartamet aspartate aspartic aspergillopepsin astaxanthin astragalus autolysed autolyzate autolyzed avocado azodicarbonamide baby
bacillus bacteria bagel baguette bai bakery baking balm balsamic balsamico bamboo banana bananas baobab bar barbarum barbecue barbeque barely barley barn barramundi bars basa basil basmati
basted batata bats batter battered bay bayleaf bbq bbs bean beans bechamel bee beechwood beeswax beet beetroot beets bell bella bengal benzoate benzoic benzonate benzoyl benzyl bergamot
berries berry besan beta betacarotene betaine betapower bha bht bhut bicarbonate bifido bifidobacteria bifidobacterium bifidum bifidus bilberry biotin biovar birch birthday biscoff biscuit
biscuits bisglycinate bisporus bisulfate bisulfite bisulfites bisulphite bit bitartrate blackberries blackberry blackcurrant blackeye blackeyed blackstrap blanched blast bleach blendtm bleu
bliss blossom blossoms blue blueberries blueberry bluefin bluefish boar boba boil bok boletus bonded bonito bonnet borlotti botanical bowl boysenberries boysenberry brain brainpack bran
branzino brassica brazil bread breadcrumb breadcrumbs breader breading breadstick breadsticks breaks bream breve brioche brisling brittle broccoli bromate bromelain brominated brownie
brownulated brulee bruschetta brussel brussels bubble bubbles buckthorn buckwheat buffalo bulgar bulgaricus bulgur bumped bun bunnies bunny buns burdock burghul burrito buter butter
buttercream buttercrunch butterfat butterfinger butterfly buttermilk butternut butteroil butterscotch buttery button buttons butyl butylated butylhydroquinone butyric cabbage cacao cactus
cadbury caesar caffeine cage cajun cake calabrese calabrian calamansi calamata calcium calcum calendula callinectes calm calrose camauba cambogia camellia camu candelilla candidum candied
candy cane cannabidiol cannellini cannoli canola cantaloupe canthaxanthin cap capelin caper capers cappuccino capric caprylic capsaicin capsanthin capsicum carageenan caramel caramelised
caramelized caraway carb carbamide carbohydrate carbon carbonate carbonated carboxmethylcellulose carboxy carboxymethycellulose carboxymethyl carboxymethylcellulose cardamom cardamon carmel
carmelized carnaroli carnauba carnaubawax carnitine carnosine carnosyn carnuaba carnuba carob carom caroten carotenal carotene carotenes carotenoids carotenol carotine carp carrageen
carrageenan carrageenen carragenan carrot carrots cascabel casei casein caseinate caseinates casel cashew cashewmilk cashews casienate cassava cassia castelvetrano cat catalina catfish
catsup cauliflower cavatappi cayenne cbd celeriac celery cellulase cellullose cellulose celtic cereal cerelose ceremonial cerevisiae chaga chai chalcogramma chalcogrammus chamomile chamoy
champignon chana chanterelle chanterelles charcoal chard cheetos cheeze chelate cherries cherry chervil chestnut chews chex chia chick chick'n chickn chickory chickpea chickpeas chicle
chicory chik'n chile chilean chilensis chiles chili chilies chilli chilpotle chimichurri chip chiplets chipotle chips chive chives chlorella chloride chlorine chlorofluorocarbons chlorophyll
chlorophyllin choc choco chocolate chocolatemilk chocolatey chocolaty choi chokeberry cholecalciferol cholesterol choline chow choy christmas chromium chrysanthemum churro chutney ciabatta
cid cider cilantro cinnamon citicoline citirc citral citrate citrates citric citricacid citron citrulline citrus clarity clementine cloud clove clover cloves clr clumping clupea cmc co2
coagulans cob cobalamin coca cocao cocktail coco cocoa coconut coconutmilk coconuts cod codfish coenzyme coffea coffee coffeeberry coffeefruit cognizin cohnii coho cola colada colby cole
coleslaw collard collards colo color colorado colori coloring colors colour colouring colourings colours comino commeal composed compote comprised comstarch con conc concetrate concord
condensed condiments confection confectionary confectioner confectioners confetti conservative consumption cookie cookies copper coq cor coratina cordyceps coriander corn cornbread
cornflakes cornflour cornflower cornmeal cornstarch cornstrach cornsyrup corrector corvina costa cottenseed cotton cottonseed couscous couverture cowpea cracker crackermeal crackers
cranberries cranberry cream creamer creamery creatine creatyl crema creme cremini cremoris creole crepe crescents crimini crisps crme croaker croakers croissant crostini crouton croutons
crumb crumbles crumbs crust crystalized csl cucumber cucumbers culantro culture cultured cultures cum cumin cupana cupcake cupric curcuma curcumin curly currant currants curry custard
cyanocobalamin cyanocobalamine cyanocobolamin cyclodextrin cysteine cytidine daikon dairy dal dandelion dasheen date datem dates decaffeinated decorettes dehulled dehydrate deionized del
delbrueckii delta deltalactone demerara demi demineralized deproteinized dextrin dextrine dextrose dha diacetate diacetyl diacetylactis diacetyltartaric diafiltered diammonium diastatic
dibasic dicalcium diesters dietarily diglicerides diglycerdies diglyceride diglycerides diglycerids digylcerides dihydrate dihydrogen dijon dil dill dillweed dimagnesium dimethyl
dimethylpolysiloxane dioctyl dioxide diphosphate diphosphates dipotassium disc disodium dispersion distarch ditalini dog donut donuts doritos dough doughnut doughnuts dragon dragonfruit
dressing driedcontains dual duds dulce dulse dumpling dumplings durum dutched dye dyes dyglycerides eaas ear earl earth ebi echinacea eco edamame edta edulis egcg egg eggnog eggplant eggs
einkorn elbow elderberry elderflower elderflowers electrolyte electrolytic elemental eleuthero elm else emmer emulisifier emulsfier emulsifer emulsifers emulsion enchilada enchiladas endive
enrichedwheat enzymatically enzyme enzymes epazote ergocalciferol erthorbate erucic erythobate erythorbate erythorbic erythritol erythrobate erythrosine escallion escarole espresso essence
essences ester esters ethoxylated ethoxyquin ethyl eucalyptus evaporated every ewe's exhausted extarct extender extract extractive extractives extracts extratives extravirgin faba falafel
falvor falvors farfalle farina farro fat fats fatty fava favoring favors fcf fdc feed fennel fenugreek ferment ferments ferric ferrous fettuccine fettuccini fiber fibers fibersol fibre fiery
fiesta fife fig figs filbert filberts filefish fillo filter fin fingerling first fish flageolet flagship flakes flamin flash flatbread flavanols flavedo flavonoids flavor flavori flavoring
flavorings flavors flavour flavouring flavourings flavours flavus flax flaxmeal flaxmilk flaxseed flecks fleur floic florentinus florets florina flounder flour flours flower flowers flowing
fluoride flvr focaccia foenugreek folate folic folicacid fondant fong fontal foodstarch fordhook fortification fos fraiche frank frank's freekeh fresco fresno freudenreichii frisee fritter
fritters frosted frosting froth fructan fructo fructooligosaccharide fructooligosaccharides fructose fruit fruitrim fruits fruitwood fruity frutose fudge fuji fumarate fumaric fumed fumeric
fun fungus fusilli gadus gala galactooligosaccharides galactosidase galanga galangal gallate gallo ganache ganeden ganedenbc garam garbanzo garcinia gardein garlic gaur gbi gdl gelatinized
gelato gellan gemelli genoa genovese gentian germ ghee gherkin gherkins ghost giardiniera gigas ginger gingerbread ginkgo ginseng glacier glitter glittery glucan glucanase glucoamylase
glucona gluconate gluconic glucono gluconolactone glucosamine glucose glucosefructose glucoside glucuronolactone glumate glutamate glutamic glutamine gluten glutinous glycerides glycerin
glycerine glycerol glyceryl glycinate glycine glycol glycoside glycosides gnocchi gochugaru gochujang goji goldenberries gooseberry gorbuscha gourd gpc graham grain grainless grains grams
gran granny granola granules grape grapefruit grapes grapeseed grassfed gray graziers grit grits groats groundnut group grouper groupers growth gt's guacamole guajillo guanabana guanosine
guanylate guar guarana guargum guava guayusa guerande guittard gulf gum gumbo gumdrops gumi gumming gums gun habanero haddock halibut halkidiki halloween harengus harina harissa hash hass
hatch hawthorn hazelnut hazelnuts hci hcl head health heath helveticus hemicellulase hemp herb herbal herbs herring hershey's hesperidin hexahydrate hexameta hexametaphosphate hibiscus
hickory hidrogenated hip hips hispanica histidine hodo hogfish hoisin holly hom hominy hommus honey honeybee honeybush honeycomb honeycrisp honeydew hop hops horseradish hpmc huckleberries
huckleberry huito hummus husk husks huy hydro hydrochloric hydrochloride hydrocholoride hydrogen hydrogentated hydrolized hydrolysate hydrolysates hydroquinone hydroxide hydroxy
hydroxybutyrate hydroxylated hydroxypropyl hydroxypropylcellulose hydroxytoluene hypophthalmus iceberg icing iii illipe imo impastata inchi incl indigo infantis infusion ing inhibitori ink
inosinate inositol interesterfied inulin invertase invest iodate iodide iodine iodised iodized iron island isobutane isobutyrate isoleucine isomalt isomalto isomaltooligosaccharide
isomaltulose ivory iwon jackfruit jacobsen jaggery jalapeno jalapenos jalapeo jalapeos jalepeno jam jamaican japonica jasmine jelly jerusalem jewels jicama jimmies jolly jolokia joy juice
juiceconcentrate juices jujube jun juniper jus kaffir kaiser kalamata kale kalettes kamut kaniwa karaya kashi kat katsuwonus kefir kellogg's kelp kemel kernal kernel kernels keta ketchup
keto khorasan kibbled kidney kikurage kimchi kingfish kisses kiwi kiwifruit kohlrabi koji kola kombu kona konjac koroneiki ksm kudzu kumquat kung lacidophilus lacinato lactalbumin lactase
lactate lactic lactilate lactis lactitol lacto lactobacillus lactococcus lactoesters lactone lactose lactospore lactylate lactylic lakanto lake lakes lasagna latic latte laurel lauric lauryl
lavash lavender laver leaf leafy leavener leavening leche lechithin lecithin lecithine lecithins lecitin lecthin leek leeks leghemoglobin legume lemon lemonade lemongrass lemons lentil
lentils les lettuce leucine leuconostoc levain licorice lily lima lime limes limon limonene linaza linden lingcod lingonberries linguine linguini linoleic linolenic linseed lion's liquorice
litopenaeus loaded loaf lochhead locus locust lodide lodized lolla lollipop lollipops lollo longan longum loose lot lotus lovage lucky lucuma lucy's luke's lupin lupine lupini lutein lychee
lycium lycopene lysine lysozyme m's mac maca macadamia macadamias macaron macaroni macaroon mace mache macin mackerel mafalda magnatum magnesium mahi maitake maize malanga malate mali malic
malt malted maltitol malto maltodexrin maltodextin maltodextrin maltodextrine maltodextrins maltol maltose maltrodextrin mamey mandarin mane manganese mango mangoes mangos mangosteen
manicotti manioc mannitol manuka manzanilla maple maqui maraschino marc marcona margarine marinara marine marion marionberries marionberry marjoram market marmalade marshmallow marshmallows
marzano marzipan masa masago masala mash masoori matcha matchstick mate matrix matzo matzoh maui maximum mayo mayocoba mayonnaise mcintosh mct meal mecobalamin medjool medley mein
melanosporum melatonin melon menadione menaquinone menhaden menthe menthol meringue mesenteroides mesquite meta metabisulfate metabisulfite metabisulphite metamyosyn metaphosphate methionine
methoxyl methycellulose methyl methylbutyrate methylcellulose methylcobalamin methylfolate methylparaben meyer mfg mica micellar micro microcellulose microfiltered microground micromilled
micron mid mik mil milano milk milkfat milky millet minced mineral minerals mint mirepoix miso mission mizuna mlk mocha mochi mod modena modifed mojo molasses mold molybdate molybdenum mon
monitrate monk monkfish monkfruit monoammonium monoand monobasic monocalcium monocalciumphosphate monodiglyceride monodiglycerides monoester monoesters monofloral monoglyceride
monoglycerides monogylcerides monohydrate monohydrochloride monoitrate mononitrate mononitrite monontrate monooleate monophosphate monopotassium monosodium monostearate monosterate
monounsaturated monoxide monster monterey montmorency morel morello morels moringa morita morsels mother mousse mozuku msg muelleri muffin mulberries mulberry mullet multi multicolored
multifloral mung muscat muscovado mushroom mushrooms mustard mycelia mycelium mycoprotein mylk myrtle mytilus naan nacho nacin naicin napa nappa nat nata natamycin national naturaland
naturalflavor naturalflavors navel navy nectar nectarine nemipterus neotame nerka nestl nestle nettle niacin niacinamide nibs nicoise nicotinamide nigari nigella nigiri nisin nitrate
nitrates nitrite nitrites nitrous nixtamalized nondairy nonfatmilk nongmo noni nontat noodle noodles noor nopal nopales nopalitos nori nothing nougat nte nucleotides nulomoline nut nutella
nutmeats nutmeg nutmilk nutritional nuts nutter oak oakwood oat oatmeal oatmilk oats oil oils okara okra oleic oleifera olein oleo oleoresin oleoresins oleracea oleyl oligofructose
oligosaccharide oligosaccharides olismart olive olives oll omega omelet oncorhynchus onion onions oolong orange oranges oregano oreo org orgain organiccontains orgen orris ortho
orthophosphate oryzae orzo owyn oxidase oxide pak pal pale paleo palm palmate palmfat palmfruit palminate palmitate palmitic palmkernel palmoil palmolein panax panca pancake pancakes pandan
pangasius panini panko panthenol panthothenate pantothenate pantothenic pao papain papaya paprika par paraben parabens paracasei pareil pareils parika parsely parsley parsnip partskim
pasilla passata passion passionfruit past pasta paste pasterized pasterurized pasteurize pastry pastuerized pasturized pattie paullinia pdo pea peach peaches peanut peanuts pear pears peas
pecan pecans pectin pectinase peel pekoe pelagicus pelamis penaeus penicillium penne pens pentahydrate peony pepe pepita pepitas peppadew pepper peppercorn peppercorns peppermint
pepperoncini peppers peptides pequin perch perilla periodate permeate peroxide perservative perservatives persimmon peruano pesto petal petals pete petrolatum pez pgpr phenylalanine phophate
phospahte phospate phosphate phosphated phosphates phosphatide phosphatidylserine phospholipids phosphoric phosphorus phosphoryl phyllo phylloquinone phytase phytomenadione phytonadione
picante pickle pickles pico picolinate picual pie pigeon pignoli pignolias pike pilaf pilchardus pili piloncillo pimento pimiento pina pine pineapple pineapples pinenuts pinto piquante
piquillo piquin piri pistachio pistachios pit pita pits pizza place plam plamitate plantain plantains plantarum pleoticus plum plums poblano pod pods polenta pollack pollen pollock poly
polydextrose polydimethylsiloxane polyglycerate polyglycerol polyglycitol polynicotinate polyols polyoxyethylene polyphenols polyphosphate polyphosphates polyricinoleate polyricinoleic
polysiloxane polysorbate pomace pomegranate pomodoro pompano ponzu pop popcorn poppy poppyseed poppyseeds pops porcini portabella portabello porter portobello portunus pot potasium potassium
potato potatoes potstickers pottasium powder powered praline pralines prebiotic premier prep preservative preservatives preservatne pretzel pretzels prewashed prickly prime prior pro
probiotic probiotics propane propinate propionate propionibacterium propionic proplyene propolis proprionate propyl propylene propyleneglycol propylparaben protein proteins proten
proteolytic protien proto proud provence prune prunes prussiate psyllium pucker pudding puffs pullman pulp pulse pulses pumace pumpernickel pumpkin puree purees purple puya pyridoxal
pyridoxine pyro pyrodoxine pyrophoshate pyrophospate pyrophosphate quart quercetin quiche quillaia quillaja quince quinine quinoa quins rabe raddichio radicchio radish raisin raisins ramen
ranch rape rapeseed rasins raspberries raspberry ravioli ray's rbd reaper reb rebaudiana rebaudioside rebiana red redhot redistilled redmond redmond's redskin reducediron reese's refiner's
refried reishi rejuvelac relaxer relish rennetless resin restricted resveratrol retinol retinyl reuteri revel rhamnosus rhodiola rhubarb ribo ribofavin riboflavin ribonucleotide
ribonucleotides ribose ribotide rica rice ricemilk ricinoleate ricotta ridge rigate rigati rigatoni rind ripptein rising ritz roboflavin rochester rockfish rod roe rold roma romaine roman
ron rooibos root roots roquefort roqueforti roquefortii rosa rose rosehip rosehips rosemary rosin rossa rotini roughy roux rowanberry royal ruby russet rustic rutabaga rye s'mores saba
sablefish saccharin saccharomyces saccharose sacha sachet sacs safflower saffron sage sago saib saigon sait sal salad salar salba sali sall salmo salmon salsa salt salti salts salty salvia
sambal san sanding sandwich santa sap saponaria sapp sardina sardine sardines sarsaparilla sashimi sassafras sat sativa saturated sauce sauces sauerkraut saute saviseed savory savoy scallion
scallions scampi scfos schisandra scone scorpion scramble scrambled sea seabass seasalt seasame seasoning seasonings seaweed sectors seed seeds seitan sel selenate selenite selenium
selenomethionine semisoft semolina sencha senna seperated sequins serine serrano sesame sesamemilk sesbania seville shallot shallots shares shea sheanut sherbet shermanii shiitake shine
shishito shiso shitake shoot shoots shortbread shortening shorting sichuan silica silicate silicium silico silicoaluminate silicon silicone sin sinensis size skimmilk skip skipjack skittles
skyr slaw slippery slt smart smelt smelts smith smoothness snapper snappers snickerdoodle snickers snouts snow snowflake sockeye soda sodium sodiumbicarbonate sodiumphosphates soduim sodum
softener soi sojae sole sona sonoma soozy's sorbate sorbet sorbic sorbital sorbitan sorbitol sorghum sorrel soup sourdough soursop sous southwestern soy soya soyabean soybean soybeanoil
soybeans soyflour soylecithin soymay soymilk soynuts spaetzle spaghetti spearmint spears species speckled spectrum speculoos spelt spice spices spinach spirulina splenda spores sport
sprinkles sprout sprouts squash sriracha ssl stabiliser stabilisers stabilizer stabilizers stablizer stalk stalks starbucks starburst starch starches starchmodified starlight startch starts
stearate stearic stearin stearine stearoyl stearyl stearyol steel steelhead sterols steroyl stevia steviol sticky stinging stir stix store strach strains straw strawberries strawberry straws
strengthener streptococcus streusel string struvite sturgeon suagr substance substances subtilis sucanat succinate succinic sucralose sucromalt sucrose sugar sugarcane sugars suger suitable
sulfate sulfer sulfite sulfites sulfosuccinate sulfur sulphate sulphite sulphites sulphur sultana sultanas sumac sunchips sunchokes sundried sunflower sup superfood superfoods supergrain
supersweet surimi sushi svetol swai swedish sweetcorn sweetcream sweetener sweeteners sweetner sweetpotato swordfish syrup syrups szechuan tabasco taco tagatose tahini tail tails tajin talc
tamarind tamarindo tangerine tangle tango tannic tanzania tapatio tapioca tapioka taploca tara taralli taro tarragon tartar tartaric tarter tartrate tartrazine tarts tasteless tat tatsoi
taurine tavern tbho tbhq tea teff tellicherry tempeh tempura tentacles teriyaki tertiary tetra tetrapotassium tetrasodium texmati textured thaimin thaimine thamin thamine thaumatin theanine
theobroma theobromine thermophilus thiamin thiamine thiaminemononitrate thiaminmononitrate thiocyanate thiosulfate thistle thompson thread threadfin threonine thunnus thyme tidbits tigernut
tikka tilapia tilia tips titanium toast tocopherals tocopherol tocopherols tocopheryl toffee tofu toll tomatillo tomatillos tomato tomatoe tomatoes tongol topping tortellini tortilla
tortillas torula tragacanth trail transglutaminase transitional trate treacle treenuts trehalose tri triacetin tribasic tricalcium tricolor triethyl triglyceride triglycerides trimagnesium
tripeptides triphosphate tripoly tripolyphosphate tripotassium trisodium trisource tristearate triticale tron trout truffle tryptophan tuber tulsi tumeric tuna turbinado turmeric turnip
tutti twix twizzlers typickle tyrosine tzatziki ubiquinol udon uht ultragrain umami ume unblanched unbleachedenriched unflavored unsmoked unsweet urad urea uridine usa valencia valerian
valine van's vanila vanilin vanilla vanillan vanillin vannamei vapor variegate veg vega vegatable vegd vegenaise vegetable vegetables vegetal veggie veggies vegtable velvet vera verbena
vermicelli very vidalia vide vinaigrette vinegar violet vitafiber vitamin vitamina vitaminc vitamine vitamins vitt vol vpp vulgaris wafer wafers waffle wahoo wakame walleye walnut walnuts
wasabi water watercress watermelon wax waxes waxy wayfare wellmune what wheat wheatberries wheatflour wheatgerm wheatgrass whet whey whitefish whitening wholemeal wholewheat whoppers
wildberry wildflower wintergreen wok wonton woodsmoke worcestershire worchestershire xantahn xantan xantham xanthan xanthum xathan xylanase xylitol xylose yacon yam yams yeast yellow
yellowfin yerba yest yoghurt yogurt yolk yolks yuca yucca yukon yumberry yummi yuzu za'atar zante zein zero zest zinc ziti zucchini
`), SAID = set(`
a about above absorbed acidity acidulant activated active actual add added adding addition additional additionally additive additives adds adjust african after aged agent agents aid aids air
alaska alaskan alkali alkalized all allergen allergens allergies allergy alliance allow also alternative aluminum amaretto amazing american amount amounts an and anhydrous animals anti
antibiotic antibiotics anticaking antimicrobial antioxidant antioxidants any apparent approved approx approximately arctic are aroma aromatic art artesian artificial artificially artisan as
asadero asiago asian aspergillus assam assorted at atlantic attached australian back backs baconless bacterial bag baileys baked baker's bakers balance ball balls bark barrel barrels
bartlett base based bass batch bavarian be beads beat beefless beefsteak beefy been before belgian bellies belly beluga best between beverage beverages beyond big billion binder bing
biodynamic bioengineered bison bite bites bits bitter bitters bittersweet black blackened bleached blend blended blends blood body boiled bold bone boneless bones boston both bottle bottled
bottom bottoms bouillon bovine braised brand brazilian breakfast breast breasts brew brewed brewer brewers brewing brie bright brilliant brine broad broiled broken bromated brothers brown
bst bud buds buffered bulk bulking burger burgers burgundy burnt businesses by cabernet caking calf california calories can canada canadian canary cancha canned carbonation card care
carefully caret carolina carrier case casing casings cask caught cell cells center centers certified ceylon cfu chablis chain char charbroiled cheerwine cheesecake cheesecakes chemical
chewing chewy chickenless chill chilled china chinese chocolateliquor choice chop chopped chops chulpe chunk chunks chunky clam clams clarified clasico class classic clean cleaned clear
clouding cloudy club cluster clusters cncm coarse coarsely coated coating coatings cold colombian colorant colorants colored coloured colusari com comb combination comes communities complete
complex compliance components compound compressed concentrate concentrated concentrates conditioner conditioners conditions cone cones confectionery consist consisting contain contained
container containing contains content contents control controlled controls cook cooked cooking cool core cottage country covered cow cow's cows crab crabmeat crabs cracked crafted crawfish
crayfish creamy crete cricket crickets crimson crisp crisped crispy crop crops crumble crumbled crunch crunchy crush crushed crustacean crustaceans crystal crystalline crystallized crystals
cubed cubes cultivated cup cups curd curds cure cured curing curls current custom cut cutting cuttlefish daily danish darjeeling dark day days deactivated deboned decorated decorating
decoration decorations decorative deep defatted degermed degerminated deglet dehydrated delicious deluxe deodorized derivative derivatives derived desiccated designer dessert dessicated
developing dice diced dices diet dietary difference different digest digestion digestive diluted dip dipped dipping discoloration dispense distillate distilled dl does domestic dop double
down drained dried drink drinks drizzle drizzled drop drops dry due during dust dusted dusting dusty dutch each eat ecuadorian edible effect either electrolytes elements elk emulsified
emulsifier emulsifiers emulsifying encapsulated encased ends energy engineered engineering english enhance enhanced enhancer enhancers enriched enriching enrichment enrobed ensure epg epic
equipment equivalent essential ethical european everything except excess excessive expeller extend extra extracted extraction extruded eye eyed eyes facility fair fairer fairtrade family
fancy farm farmed farmers farms fashioned favor fcc fda fed fermentation fermented feta field file filets filled filler fillet fillets filling filtered fine finely finest finished finishing
fire firming firmness five flake flaked flame flamebroiled flat flavored flavorful flavoured flesh florida flow flushed foam foaming follow following food foods for forest form formation
formula formulation fortified found four fraction fractionated fragment fragments france free freeze french fresh freshly freshness freshwater fried friendly fries frisse frog from frozen
fry frying full fully fungal future garden garnish gel gelling gem gems general genetic genetically giant glace glaze glazing global gmo goat goatfish gold golden good goose gouda gourmet
grade gram grand granular granulated grass grated grating gravenstein great greater greek green grey grigio grill grilled grind ground grown gummie gummies gummy guo halal half halved halves
hamburger hamburgers hamless han hand handmade hard hardwood harmless harvest harvested has havarti have hawaiian heal hearts heat heavy heirloom help hen hens high highly himalayan hocks
holiday holy homemade homestyle homogenized hormone hormones hot house hull hulled hulls human humane humectant hungarian hydrated hydration hydrogenated hydrolysed hydrolyzed ice idaho
identical identity if igp imitation impart imparts imported improve improved improver improvers improves in inactivated inactive include included includes including india indian indicates
individually indonesian inert info information infused ingredient ingredients inhibit inhibitor inhibitors injected inner inside insignificant inspired instant instantized interesterified
intersterified into invert ionized irish irradiated is isolate isolated isolates israeli it italian italy its itself japanese jasmati java jerky jersey jumbo jupiter just kahlua keep
kentucky kettle key kid king kit kitniyot knot kombucha korean kosher label lac lactoserum lady lambsquarter lambsquarters lamp land large laxative layer layered lean least leavened leaves
leaving legs less lessof level life light lightly like line lines link links lion lipases liquid liquor list lite little live liver livers living lobster lobsters local loin loins long loss
louisiana love low lower lowfat luo madagascar made maine maintain maintains make makes mammoth manufacture manufactured manufacturer manufacturing marble marinade marinated marked marks
marrow marsala mascarpone mashed mass material matpe matter max may means meatless meaty mechanically mediterranean medium meet melt merlot mexican mexico michigan microbial microcrystalline
microencapsulated microgreens micronutrients mild mill milled million min mini miniatures minimally minimum minnesota minor mississippi mix mixed mixes mixture modified moist moisture
mollusk mollusks mono months more most mountain msc mtcc multigrain mussel mussels must native natural naturally nature nbsp neat needed negligible net neufchatel neutral never new nine
nitrogen no noir non nonfat nongenetically nonhydrogenated nonnutritive nonpareil nonpareils north northern northwest norwegian not ntss nuggets number nutrient nutrients nutrition nutritive
occasional occur occuring occurring occurs ocean octopus of off old on one only opportunities or oregon organic organically oriental origin original orless oryza osmosis other our out outer
outside oven over overlay own oxidant oxidation oxidized oyster oysters pacific pack package packaged packaging packed packet packets pad pan paper parboiled parfried park part partially
partly parts passover pastel pasteurised pasteurized pasture patch patent patties patty pearl pearled pearlescent pecorino peeled pen per percent permitted peru peruvian petite pgi pheasant
phenylketonurics philippines picked pickling piece pieces pig pigment pigments pigs pink pinot pinwheels pitted plain plant plants plasma please plus pocket polish polished polishing popped
popping porcine porkless port portion pouch poultry pound powdered power ppm prawn prawns pre prebrowned precooked predust predusted prefried pregelatinized premium premix preparation
prepared present preserve preserved preserves preserving press pressed prevent previously process processed processes processing produce produced producers product products project promote
propellant proportion proportions proprietary protease proteases protect protectant protected protecting protective provide provides puff puffed punch pure purified purpose purpurea quail
quality quartered quarters queen quick rabbit rainbow rainforest raised raising range raw rbgh rbst ready real recipe reconstitute reconstituted reduce reduced reducing reduction refined
refiners refinery refresher refrigerated regenerative regular regulate regulates regulator regulators rehydrated release released removed rendered rennets replacer resinous resins resistant
responsibly restored retain retainer retaining retains retard retention reverse rib ribbon ribs rich rinds ring rings ripe ripened ripple rippled roast roasted rock roll rolled rolls romano
rosebuds rotisserie round rspo rub rubbed runny salted same sauted sauteed sauvignon say scallop scallops scented seafood seal seared season seasonal seasoned secret sections sediment see
seedless segments select selected self semi semisweet separated separation sequestrant serve serves serving set seven shade shake shaped shapes shared sharp shaved shavings sheep shelf shell
shelled shellfish shells shoepeg short shoulder shoulders shown shoyu shred shredded shreds shrimp shrimps siberian sicilian sifted significant significantly silk silky silver simple single
skim skimmed skin skinless skins slat slice sliced slices slider slightly slivered slow small smiles smoke smoked smokehouse smokey smoky smooth snack snacks snap snaps soaked soft solar
solid solids soluble solution some sour source sources south southern southwest spain spanish sparkling special specks spicy spirit spiritless spirits split spoilage sponge spotted spp spray
sprayed spread spreadable spring sprinkle sprouted square squeezed squid ssp stabilised stability stabilize stabilized stabilizing stable standard standardized standards star stars starter
statement steak steakhouse steakless steaks steam steamed steeped stem stems sterilized stick sticking stomach stone stoneground strained strength strip strips structured stuffed stuffing
style sub subsp substitute such sufficient sulfured sulphured summer sun sunset super superfine supplement supplements support supreme surface sustainable sustainably sustained sustains
sweet sweetened swimming swine swirl swiss synthesized synthetic system table tack tahitian tamari tangy tart tartness taste tasting tasty temperature tended tender tenderizer tenderloin
tenders tennessee tested texas texture texturized texturizer thai thailand than that the their them then these thick thicken thickened thickener thickeners thickening thickness thigh thighs
thin this those three through tilde time tiny to toasted top topical topped topper toppers tops total trace traces tracks trade traded trading traditional trans treated treatment tree trim
trimmed triple trivial tropical true trumpet tube tubes turkeyless turkish turtle tuscan twist twists two type types ultra ultrafiltered unbleached unbromated uncooked uncured under
unenriched unfiltered uniform unmodified unpasteurized unpeeled unprocessed unrefined unroasted unsalted unsulfured unsulphured unsweetened untreated up usda use used uses using usp vacuum
valley value variable variety various vary varying vegan vegetarian venison verified vermont viable vietnam vietnamese vine vines virgin virginia visit vit vital volume wall warm wash washed
washington way we weed wehani weight well west wet when which while whip whipped whipping white whiteness whites whole wholegrain wide wild will winesap winesaps wing wings winter wisconsin
with within without wonf wood woodear wrap wrapped wrapper www x yard year york you young your zabiha zabihah zealand zesty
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
for (const w of set('gelatin gelatine gelatins collagen pork bacon ham hams lard tallow suet beef chicken turkey meat meats broth stock sausage sausages pepperoni salami prosciutto mutton lamb veal duck animal alcohol ethanol wine wines beer rum bourbon brandy liqueur whiskey whisky vodka tequila sherry cognac')) STRICT[w] = H;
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
else if (/\s/.test(c)) { if (t[t.length - 1] !== ' ') put(' ', i); }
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
const NUMBER = /^e(?:[1-9]\d\d|1[0-5]\d\d)[a-i]?$/; // E471, as packs from abroad write it. The ones that matter stand in words.js
function known(w) {
w = w.toLowerCase().replace(/'s?$/, '');
return has(w) || NUMBER.test(w) || ENDS.some(([a, b]) => a.test(w) && has(w.replace(a, b)));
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
const joined = Object.keys(STRICT).find(k => k.length > 3 && w.length > k.length + 2 && ((w.startsWith(k) && (k.length > 4 || known(w.slice(k.length)))) || (w.endsWith(k) && (k.length > 4 || known(w.slice(0, -k.length))))));
if (joined) return joined; // "chickendrumsticks"
const x = shape(w);
for (const [k, y] of SHAPES) if (x === y || (k.length > 3 && apart(x, y, k.length > 7 ? 2 : 1) <= (k.length > 7 ? 2 : 1))) return k;
return '';
}
const PIECES = {};
function pieces(w) {
if (w.length < 7 || w.length > 34 || known(w)) return '';
if (PIECES[w] !== undefined) return PIECES[w];
const best = [[]];
for (let i = 0; i < w.length - 2; i++) if (best[i]) for (let j = i + 3; j <= w.length; j++) { const p = w.slice(i, j); if (has(p) && (!best[j] || best[j].length > best[i].length + 1)) best[j] = [...best[i], p]; }
return PIECES[w] = best[w.length] && best[w.length].length < 5 ? best[w.length].join(' ') : '';
}
const SLIPS = { reef: 'beef', bee: 'beef', been: 'beef', lamp: 'lamb', park: 'pork', york: 'pork', land: 'lard', yard: 'lard', card: 'lard', meet: 'meat', neat: 'meat', heat: 'meat', melt: 'meat', vine: 'wine', wide: 'wine', fine: 'wine', nine: 'wine', line: 'wine', stick: 'stock', both: 'broth', hem: 'ham', him: 'ham' };
const SLIP = /\b(?:reef|bee|been) (?:fat|broth|stock|meat|extract|tallow|suet|gelatine?|flavou?r)\b/gi;
const rx = s => new RegExp(`(^|[^0-9a-z])(?:${s.replace(/ \?/g, '\\s*').replace(/ /g, '\\s+')})(?![0-9a-z])`, 'gi');
function each(re, t, go) {
re.lastIndex = 0;
for (let m; (m = re.exec(t));) { const s = m.index + m[1].length, e = m.index + m[0].length; if (e > s) go(s, e, t.slice(s, e)); else re.lastIndex++; }
}
const HEADS = rx('(?:(?:other|active|inactive|medicinal|non-medicinal) )?(?:ingredients?(?: list| statement| declaration)?|ingredientes|ingredienti|ingredienten|ingredienser|zutaten|innehall|skladniki|bestanddelen|sastojci|sestavine|icindekiler)');
const STOP = rx("(?:distributed|distr|manufactured|mfd|mfg|packed|packaged|produced|made|imported|marketed|sold|prepared|baked|roasted)\\.? (?:exclusively |only |and (?:distributed|packed|packaged|sold|marketed) )?(?:by(?! (?:[a-z]+ )?ferment)|for)|dist\\.? by|(?:nutrition|supplement) facts|nutrition(?:al)? information|serving size|servings? per|amount per serving|% daily value|net (?:wt|weight)|keep (?:refrigerated|frozen|in|cool|dry)|refrigerate after|store (?:in|at|below|unopened|frozen|refrigerated)|best (?:by|before|if|when)|use by|sell by|exp(?:iry)? date|www|https?|visit (?:us|our)|call (?:us|toll|1)|toll free|questions|customer service|product of|made in(?! (?:an?|the|our|shared) )|all rights reserved|please recycle|scan here|allerg(?:en|y) advice|for allergens|(?:produced|packed|packaged|manufactured|processed) in (?:the )?(?:eu|e\\.u\\.|european union|usa?|u\\.s\\.(?:a\\.?)?|united states|uk|united kingdom|canada|mexico|germany|france|italy|spain|poland|netherlands|belgium|austria|switzerland|turkey|greece|china|japan|korea|india|thailand|vietnam|malaysia|indonesia|pakistan|brazil|egypt|morocco|a protective)|(?:average |typical )?nutrition(?:al)? (?:values?|declaration)|energy:? \\d[\\d.,]* ?k(?:j|cal)|(?:manufacturer|producer|importer|distributor|brand|ean(?: code)?|barcode|article (?:number|no\\.?)|country of origin|net (?:quantity|contents?)|storage(?: conditions| instructions| advice)?) ?[:(\\n]");
const SHOP = rx('(?:(?:customer|product) )?reviews? ?[:(\\d]|related products|similar products|(?:you may|you might|customers|people|others|shoppers) (?:who (?:bought|viewed) this )?(?:also )?(?:like|bought|viewed|buy)|frequently bought together|sponsored'); // other goods and other people: never a list
const COOK = rx('(?:cooking |heating |preparation |baking |microwave )?(?:directions|instructions)|preheat|serving suggestions?|not (?:recommended|intended|suitable) for|consult your');
const TALK = rx('how to|recipes?(?: ideas?)?|warnings?|cautions?|(?:perfect|great|delicious|excellent|ideal|wonderful|good|best) (?:for|with|on|over)|enjoy|try (?:it|with|our|these)|goes (?:well|great|perfectly|best) (?:with|on)|serve(?:d|s)? (?:it |them )?(?:with|on|over|warm|cold|hot|chilled|alongside)|(?:use|apply|rub|sprinkle|shake|brush|spread|drizzle|pour) (?:it |generously |liberally )?(?:on|for|in|as|over|onto|before)|pairs? (?:well |perfectly |great |nicely )?with|suggested uses?|for best results|(?:an? |our )?favou?rite (?:with|on|for)'); // these only where a sentence begins: "BBQ recipe pork jerky" is an ingredient
const NOTE = rx('(?:may|might|could) (?:also |still )?contain(?: traces? of)?|facilit(?:y|ies)|equipment|(?:same|shared) (?:production )?(?:lines?|machines?|machinery|kitchens?|plant|fryers?|oil)|in an? (?:plant|factory|bakery|kitchen|building) (?:that|which|where|with)|also (?:process|handle|pack|make|produce)[a-z]*');
const ALLERGEN = 'bioengineered|wheat|milk|dairy|soy|soya|soybeans?|eggs?|peanuts?|tree|nuts?|almonds?|cashews?|walnuts?|pecans?|hazelnuts?|pistachios?|macadamias?|coconuts?|fish|shellfish|crustaceans?|sesame|gluten|barley|rye|oats?|mustard|celery|lupin|sulph?ites?|sulfites?|phenylalanine|caffeine|lactose';
const HANDLED = new RegExp(`^(?:${ALLERGEN}|and|or|such|as|including|incl|like|e|g|contains?|products?|ingredients?|other|also|the|brazil|pine|butternuts?|beechnuts?|chestnuts?|filberts?|pilinuts?|shea|lychee|cod|pollock|salmon|tuna|anchov(?:y|ies)|bass|flounder|tilapia|crabs?|shrimps?|lobsters?|crayfish|crawfish|prawns?|casein|whey|kamut|spelt|triticale|seeds?|grains?|cereals?|containing|pieces|traces?|amounts?|residues?)$`, 'i'); // what a note about the factory names
const ALLERGY = rx(`(?:contains?|allergens?(?: information| advice| info| statement)?|allergy (?:information|advice|info))\\s*:?\\s*(?:contains?\\s*:?\\s*)?(?:(?:${ALLERGEN}|and|or|ingredients?|food|derivatives?|products?)[\\s,&/:()]*)+(?=[.*\\n]|$|(?:made|may|manufactured|produced|processed|distributed|packed|net|product|this)\\b)`);
const HALAL = /\b(?:halal|zabihah?|dhabihah?)\b/i, UNHALAL = /\b(?:non|not|no|isn't|never|without)[- ]+(?:[a-z]+ ){0,2}(?:halal|zabihah?|dhabihah?)\b/i;
const says = s => HALAL.test(s) && !UNHALAL.test(s);
const only = s => says(s) && !/[a-z]/i.test(s.replace(/\b(?:halal|zabihah?|dhabihah?|certified|certification|approved|slaughtered|hand|cut|sourced?|sources|from|by|the|an?|animals?|is|are|all)\b/gi, ''));
const PIG = /\b(?:pork|porcine|pigs?|swine|hogs?)\b/i, LAND = /\b(?:beef|bovine|cows?|cattle|cowhide|pork|porcine|pigs?|swine|chicken|poultry|animals?|calf|kid|lamb|sheep|goat)\b/i, FISH = /\b(?:fish|poisson|pescado|pesce|peixe|balik|ikan|tilapia|cod|pollock|salmon|carp|catfish|pangasius|marine|seaweed)\b/i;
const FINE = '(?:m[il1]cr[o0]+b[il1]a[il1](?:ly)?|mocrobial|microbic|veg[ei]?t[aei]ble|vegatable|vegetal|vegetarian[- ]friendly|vegetarian|vegan|plant|fungal|bacterial|yeast(?=[- ](?:derived|based|sourced?|produced|origin))|synthetic|non[- ]{0,3}animal|fermentation|fermented|fermentation[- ]produced|aspergillus|bacillus|saccharomyces|kluyveromyces|(?:rhizo)?mucor|papayas?|pineapples?|egg whites?)';
const FINE_AFTER = FINE.replace('|fermentation|fermented|', '|'); // behind the word: "enzymes fermented wheat" only lacks a comma
const BEFORE = new RegExp(`${FINE}[- ]*(?:derived|based|sourced?|produced)?(?:\\s*(?:,|and|or|&|/|and/or)\\s*${FINE}[- ]*(?:derived|based|sourced?|produced)?)*(?:[- ]+(?:kosher|cheese|milk[- ]clotting|coagulating|type|grade|liquid|protease|proteolytic|digestive))*\\s*$|[(\\[]\\s*(?:non[- ]{0,3}animal|microbial|vegetarian|vegan)\\s*[)\\]]\\s*(?:kosher |cheese )?$`, 'i');
const LINK = '(?:is|are|was|were|made|derived|produced|sourced?|sources?|obtained|comes?|coming|used|of|from|with|by|a|an|the|all|100 ?%?|only|natural|pure|purely|this|product|in|non[- ]gmo|organic|contains?|including|kosher)';
const NOUN = '(?![- ]+(?:colou?r\\w*|juices?|oils?|gums?|powders?|starch\\w*|fats?|shortening|proteins?|fib(?:er|re)s?|cellulose|glycer\\w*|extracts?|broth|stock|solids?|cultures?)\\b)';
const BEHIND = new RegExp(`^\\s*[*\\u2020\\u2021^+:,-]*\\s*(?:[(\\[]\\s*(?:yeast|fermentation)\\s*[)\\]]|(?:which (?:is|are) |that (?:is|are) )?suitable for vegetarians?\\b|[(\\[]*\\s*(?:${LINK}[\\s:-]+)*(?:${FINE_AFTER}\\b${NOUN}|(?:from|by|through|via) (?:[a-z]+ )?(?:yeast|fermentation)\\b))`, 'i');
const FOOTNOTE = mark => new RegExp(`${mark.replace(/[*+^]/g, '\\$&')}\\s*(?:(?:${LINK}|enzymes?|rennets?)[\\s:-]+)*(?:${FINE_AFTER}\\b${NOUN}|(?:from|by|through|via) (?:[a-z]+ )?(?:yeast|fermentation)\\b)`, 'i');
const NOT_ANIMAL = /^[\s.,:;*()\[\]-]{0,4}(?:(?:made|used|contains?|containing|are|is|this|these|product|cheese|with|the|derived) )*(?:(?:no|not|never|without|free (?:of|from))[- ]+(?:any |an? |from |of |derived from |sourced from |made (?:with|from) )*animals?\b|animal (?:rennets?|enzymes?)[- ]free\b)/i; // "enzymes (no animal rennet)"
const FINE_ENZYME = /^(?:[a-z]+ ){0,2}(?:amylases?|glucoamylase|invertase|papain|bromelain|lactase|lysozyme|transglutaminase|xylanase|cellulase|hemicellulase|pectinase|asparaginase|phytase|glucose oxidase|catalase|ficin|actinidin|peroxidase|laccase|amylolytic|amylaceous|diastase|maltase|sucrase|lactose(?= enzymes?$)|beta[- ]glucanase|glucanase|galactosidase|alpha[- ]galactosidase|protein[- ]glutaminase)(?: enzymes?)?(?: preparation)?$/i, BLEND = /^\s*(?:enzymes?|blend|mix(?:ture)?|complex|preparation|system|formula)\b/i, FINE_ONLY = name => name.trim().split(/\s*(?:,|\/|&|\b(?:and|or)\b)\s*/i).filter(x => x).every(x => FINE_ENZYME.test(x)) || /^(?:organic )?(?:wheat|barley|malt|malted barley|rice|plant|alpha) enzymes?(?: amylase)?$/i.test(name.trim());
const X = "(?:pork|gelatine?|lard|alcohol|meat|beef|chicken|animal(?: products?| by-?products?| ingredients?| fats?| rennets?| enzymes?| derivatives?| sources?| origin)?|rennet|enzymes)";
const FLESH = '(?:beef|chicken|pork|bacon|hams?|turkey|sausages?|meat ?balls?|meats?|meat ?loaf|hot ?dogs?|frankfurters?|franks?|pepperoni|chorizo|salami|bologna|pastrami|burgers?|jerky|steaks?|bratwursts?|brats|kielbasa|wieners?|gyros?|corn ?dogs?)', PARTS = '(?:crumbles?|strips?|patt(?:y|ies)|tenders?|links?|bits|slices|grounds?)';
const SAFE = [
'(?:products?|produced?|made|grown|packed|origin|imported|raised|harvested|figs|apricots|raisins|hazelnuts)(?: [a-z]+){0,2} (?:of|in|from) turkey',
"(?:chicken|duck|turkey|hen|quail|goose|poultry)(?:'s)? eggs?(?: whites?| yolks?)?",
'(?:vegetable|vegan|vegetarian|veggie|mushroom|meatless|plant[- ]based|not?[- ](?:chicken|beef)|chickenless|beefless) (?:bouillon|broth|stock|consomme|suet|lard|tallow|fat|collagen)(?: cubes?| powder| base)?',
'(?:fisch|vis|fiske?)gelatine?', '(?:vinaigre|vinagre|aceto|otet|ocet)(?: [a-z]+)? (?:de|di|do|del|din|z) (?:vin|vino|vinho|wina|alcool|alcohol|alcol|jerez|xeres|sidra|cidre)(?: [a-z]+)?',
'(?:fish|marine|vegan|plant) collagen(?: peptides?| protein)?', '(?:fish|pin|small) bones?', '(?:may|might|could|can) (?:still |also |occasionally )*(?:contain|have)(?: an?)?(?: some| small| few| occasional| tiny| pin)* bones?(?: fragments?)?',
'(?:fish|walnut|pecan|almond|cashew|peanut|pistachio|macadamia|nut|sunflower(?: seed)?|pumpkin(?: seed)?|fruit|mango|avocado|tomato|surimi|white ?fish|tuna|salmon|cod|pollock|sea|melon|watermelon) meats?',
"steak-cut", "frank'?s'? red ?hot", "(?:wine|beer|brewer'?s?'?|distiller'?s?'?|champagne|sake) yeasts?", 'wine grapes?',
'(?:poly ?vinyl|fatty|wool|polyhydric|iso ?amyl|amyl|phen(?:yl)?ethyl|furfuryl|cinnamyl|anisyl) alcohols?', '(?:distilled )?alcohol vinegars?', 'vinegars? (?:made )?(?:from|of) (?:[a-z]+ ){0,5}(?:alcohol|wine|sherry)', '(?:sherry|champagne|port|madeira|marsala|burgundy|chardonnay|cabernet(?: sauvignon)?|pinot (?:noir|grigio|gris)|merlot|zinfandel|riesling|chianti|prosecco|cava|moscato|muscat|banyuls|raspberry|rice|syrah|shiraz|malbec|lambrusco|brandy|cognac|spirits?|sake|mead|rioja|tempranillo|vermouth)(?: (?:red|white|rose))?(?: wine)? vinegars?', '(?:champagne|sherry|port|marsala|brandy) (?:and|&) (?:[a-z]+ ){1,3}vinegars', 'spirit (?:and|&) (?:[a-z]+ ){1,3}vinegars?', '(?:cabernet(?: sauvignon)?|pinot (?:noir|grigio|gris)|merlot|zinfandel|riesling|chardonnay|syrah|shiraz|malbec|muscat|moscato|concord)(?: [a-z]+){0,2} (?:grapes?|juices?|must|raisins?|jelly)', '(?:(?:red|white|rice) )?wine (?:and|&|or) (?:balsamic|rice|cider|apple cider) vinegars?',
`(?:does not|doesn't|do not|don't|never|not) (?:contain|include|use|have)(?: any)? ${X}(?:(?:, ${X})*,? (?:or|nor|and) ${X})?`, `(?:not|no) ${X}`,
`(?:without|(?:not|never|nor) (?:of|from|derived from|sourced from|made from|made with)|free (?:of|from)|no (?:water|sugar|preservatives) or)(?: an?| any)? ${X}(?: (?:or|nor|and) ${X})*`, 'animal (?:rennets?|enzymes?|products?|fats?)[- ]free', `(?:${FLESH}|gelatine?|lard|alcohol|wine|beer|rum|bourbon|brandy|liquor|carmine|cochineal|shellac|enzymes?|rennet)[- ]free(?![- ]?(?:range|run|roam|from|form|of)\\b)`,
'(?:not|non) (?:from )?(?:an? )?(?:synthetic|artificial)(?: sources?)? (?:or|nor) (?:an? )?animals?(?: sources?| origin| derived)?', '(?:fed|hormones or|antibiotics or) (?:any )?animal by-?products?', "(?:not|isn't|aren't)(?: found| used| present| normally| usually)* in (?:regular|traditional) [a-z]+",
'malted (?:barley|wheat)(?: (?:wheat|barley|flours?|flower))*(?: added)?(?: (?:as|with)(?: an?)?| an?)(?: natural)? enzymes?(?: additives?| addictives?)?', 'naturally[- ]occurr?ing enzymes?', 'co-enzymes?(?: q[- ]?10)?', '(?:defatted )?enzyme[- ]active (?:defatted )?soy(?:bean)?(?: flour)?', 'enzyme[- ](?:modified|treated) (?:steviol glycosides?|stevia)', 'bacillus coagulants?', 'no rennet (?:or|and) pepsin',
'indigo[- ]?carmines?', 'blue (?:no\\.? ?|# ?)?2 carmine', 'grape musk',
"(?:bull|tiger|dragon)'?s'? blood(?: beets?| flavou?r\\w*)?", '(?:beer|ale) nuts', '(?:red|white) kidneys?', 'horn(?:e?y)? goat weed', "(?:cows?|goats?|sheep|ewes?|buffalo)(?:'s?)?(?:(?:,|,? ?(?:and|&|or|and/or)|/) ?(?:cows?|goats?|sheep|ewes?|buffalo)(?:'s?)?)+ (?:milks?|cheeses?|butter|cream|yogh?urt|whey|curds?)",
'eggs? (?:laid )?(?:from|by|of) (?:[a-z-]+ ){0,4}(?:hens?|chickens?|ducks?|quails?)', 'little (?:bread|red) hen', '(?:(?:bloody|candy|mini|sugar|skulls?|bats?|spooky) (?:(?:and|&) )?)+(?:cross ?)?bones?(?: (?:candy|candies|sprinkles?))?', 'bones?(?: ?/ ?skulls?)? (?:candy|candies|sprinkles?|shaped)', 'crackling (?:candy|candies|crystals?)', 'vanilla(?: beans?)? specks?',
"frank'?s'? (?:(?:original|hot|wings?|buffalo|cayenne|pepper|chil[ei]|sweet|style) )+sauce", '(?:non|no|without)[- ]bone[- ]char(?: sugar)?', 'bone[- ]char[- ]free', 'madagascar[- ]bourbon', 'bourbon[- ]madagascar', '(?:garam|tikka|chai|curry|chana|chole|tandoori) marsala',
'(?:(?:solid|chunk|light|white|dark|red|flaked) )+meat (?:tuna|fish|salmon)', '(?:tuna|salmon|fish|cod|pollock|pollack|hake|haddock|mackerel|croaker|shark|eel|catfish|tilapia|sardine)(?: (?:light|white|dark|red|minced))? meats?',
'artificial bacon (?:bits|chips|pieces)', `(?:beyond|impossible)(?: foods?)? ${FLESH}(?:'s)?(?: (?:[a-z-]+ ){0,4}(?:${FLESH}|${PARTS}))?`, `(?:tofurky|field roast|lightlife|gardein|incogmeato|sweet earth|no evil foods?|upton'?s(?: naturals)?|morningstar(?: farms)?|loma linda)(?:'s)? (?:[a-z-]+ ){0,4}${FLESH}(?: ${PARTS})?`, 'benevolent bacon(?: bits)?', 'harmless ham',
'(?:vegan|vegetarian|plant[- ]based) (?:shrimps?|prawns?|crab|scallops?|lobster|calamari|clams?|oysters?|seafood)', `(?:vegan|vegetarian|plant[- ]based|meatless|meat[- ]free) (?:(?!(?:fed|diet|feed|raised|grain)\\b)[a-z-]+ ){0,3}${FLESH}(?: ${PARTS})?`, `(?:vegetable|textured vegetable|pea) protein ${FLESH}`, '(?:eggplant|coconut|shiitake|carrot|salmon|tuna) bacon', '(?:carrot|salmon|tuna|fish|cod) (?:hot ?dogs?|sausages?|franks?|jerky|burgers?|bratwursts?|pepperoni|pastrami)', '(?:mushroom|coconut|jackfruit|banana|eggplant) jerky',
`${FLESH}[- ](?:style|type|like)[- ](?:soy|plant[- ]based|vegan|vegetarian|meatless|seitan|tofu|tempeh|textured vegetable)(?: (?:protein|${PARTS}))*`, `${FLESH} seitan`, '(?:italian )?sausage soy crumbles?', `${FLESH} made (?:entirely )?(?:from|of|with|out of) plants`,
'imitation (?:crab|lobster|shrimp|scallops?)(?: meat)?', 'enzymatic(?:ally)?',
].map(rx);
const SEAMEAT = rx('(?:shrimps?|prawns?|scallops?|conch|squid|crabs?|lobsters?|clams?|oysters?|mussels?|krill|crawfish|crayfish|langostinos?|abalone|octopus|snails?|calms?)(?: (?:tails?|claws?|legs?|body|lump|white|dark))* meats?'); // the word "meat" says nothing there, the word before it does
const SLAUGHTER = 'Halal only when the animal was slaughtered the halal way. The label does not say.', DRINK = 'A drink with alcohol.', SEA = 'From the sea, but not a fish. Muslims differ on it.';
const NOT_MEAT = /^\s*(?:breads?|pitas?|flat ?breads?|seasoning|spices?|sauce|style|mix|rub|flavou?r\w*|buns?|rolls?|relish|dill|pickles?|chips|helper|dressing)\b/i;
const OWN = [
[H, 'pork', 'Meat from a pig.', 'tonkotsu|chashu|char ?siu|porchetta|fat ?back|lardo|culatello|cotechino|trotters|ham hocks?|carne al pastor'],
[H, 'blood', 'Blood is haram.', "(?:(?:beef|bovine|pork|porcine|pig'?s?|chicken|dried|cow) )*blood(?: plasma| meal)?|(?:bovine |porcine |blood )plasma|ha?emoglobin|black pudding|morcilla", null, /^\s*(?:oranges?|sugars?|glucose|pressure|cholesterol|lipids?|flow|circulation)\b/i],
[H, 'meat', SLAUGHTER, "(?:(?:wild|ground|dried|cooked|smoked|minced) )*(?:rabbit|elk|deer|reindeer|ostrich|emu|kangaroo|alligator|crocodile|capon|poussin|guinea fowl|fowl|hens?)(?: (?:meat|jerky|steaks?|fat))?|(?:camel|horse|buffalo|turtle|bear|moose|frog)[- ](?:meat|jerky|steaks?|legs?|fat|tallow|suet|liver|bones?|roast)|ground buffalo|giblets?|gizzards?|sweetbreads?|offal", null, /^\s*(?:of the|house)\b/i],
[H, 'meat', SLAUGHTER, 'goat(?: meat)?', /\b(?:milk|cheese|yogh?urt|whey|cream|butter)(?: from)? ?[(\[]? ?(?:(?:cows?|sheep|ewes?|buffalo|goats?)(?:'?s)?(?:,? (?:and|or|&) |, ?|\/| ))*$/i, /^\s*(?:'s|milk|cheese|butter|cream|yogurt|whey|kefir|dairy|gouda|cheddar|feta|brie|horn)/i],
[H, 'meat', SLAUGHTER, 'hamburgers?|cheeseburgers?|cheese ?steaks?|beef ?burgers?|gyros?(?: meat)?|shawarma|doner(?: kebab)?|kebabs?|kabobs?|barbacoa|birria|cecina|machaca|biltong|droewors|bresaola|demi[- ]glace|haggis|merguez|lap cheong|pemmican|carne(?: asada| seca)?|pollo|viande|boeuf|poulet|fleisch|rindfleisch|cold cuts|corned beef|spam', null, NOT_MEAT],
[H, 'meat', SLAUGHTER, '(?:[a-z]+)?wurst(?:chen)?|landja?e?ger|cervela[ts]|thuringer|kabanos[a-z]*|cabanossi|krakauer|csabai|kolbas[a-z]*|kielbas[a-z]*|su[cdj]?[jz]?uks?|sou?[dt]?[jz]ou?ks?|soutzoukia?|loukanik[ao]|cevap[a-z]*|salsiccia|saucisses?|saucissons?|andouillettes?|b[ou]tifarra|chistorra|sobrasada|fuet|salchich(?:as?|on)|boerewors|pastirma|basturma|finocchiona|rillettes|embutido|longgani[sz]a|goetta|livermush|pepperonis|hot ?dogs?|corned ?beef|horse ?meat|pig ?skins?|lap ?cheong|char ?siew', /\b(?:vegan|vegetarian|veggie|vegetable|plant|based|less|free|soy|soya|tofu|seitan|mushroom|carrot|salmon|tuna|fish)[- ](?:[a-z]+ )?$/i, NOT_MEAT],
[H, 'pork', 'Meat from a pig.', 'schweinefleisch|schinken|saindoux|jambon|maiale|soppressata|sopressat[ao]|al pastor'],
[H, 'pork', 'Meat from a pig.', '(?:haus)?schwein[a-z]*|(?:ganse|schweine|griebe[a-z]*)?schmalz|[a-z]+speck|speck(?:wurfel|streifen)|[a-z]+schinken|cochon|couenne|puerco|panceta|tocineta|lechon|longaniza|linguica|strutto|suin[aoie]|guanciale|toucinho|banha|porco|varken[a-z]*|spek(?:jes|reepjes|blokjes)?|reuzel|wieprz[a-z]*|smal(?:ec|cu|cem)|boczek|slonina|szynka|flaskkott|sidflask|griskott|svin[a-z]*|skink[ae]|domuz[a-z]*|babi|kh?inzir|hinzir|sertes[a-z]*|szalonna[a-z]*|diszno[a-z]*|veprov[a-z]*|bravcov[a-z]*|slanin[a-z]*|sadlo|baboy|thit heo|thit lon|mo heo'],
[H, 'meat', SLAUGHTER, '(?!frucht)[a-z]*fleisch(?!mann)[a-z]*|rinder[a-z]*|rindst[a-z]+|huhn|huhner[a-z]*|hahnchen[a-z]*|geflugel[a-z]*|truthahn[a-z]*|puten[a-z]*|kalbs[a-z]+|tierfett|knochen[a-z]*|volaille|dinde|canard|agneau|veau|graisse (?:animale|de [a-z]+)|suif|sebo|ternera|vacuno|buey|cordero|pavo|grasa animal|manzo|bovino|vitello|agnello|tacchino|sego|frango|carneiro|sigir[a-z]*|(?:dana|kuzu|koyun|hindi) eti|tavuk[a-z]*|kuyruk yagi|daging|lembu|sapi|ayam|kambing|lemak (?:haiwan|hewan)|rundvlees|runder[a-z]*|rundvet|kip|kippen[a-z]*|kalkoen[a-z]*|vlees[a-z]*|wolow[a-z]*|kurcz[a-z]*|mies[ao]|miesn[a-z]*|notkott|kyckling[a-z]*|okse(?:kjott|kod)|kylling[a-z]*|storfe[a-z]*|marha[a-z]*|csirke[a-z]*|hovezi|kureci|goved[a-z]*|piletina|thit (?:bo|ga)|karne|manok'],
[H, 'gelatin', SLAUGHTER, '[a-z]+gelatine?|gelatini|gelatyn[a-z]*|jelatin[a-z]*|zs?elatin[a-z]*|zelatyn[a-z]*'],
[H, 'alcohol', 'Usually there to carry a flavor. Labels almost never say how much stays in the food.', '(?:e|ins)[ -]?1510|(?:ethyl)?alkohol|alcools?|alcol|alkol|alcoois|etanol|weingeist', /(?:\b(?:ohne|sans|senza|sin|sem|zonder|uden|utan|uten|without|no|non)|0(?:[.,]0+)? ?%)[\s-]*$/i, /^[\s-]*(?:frei|free|vrij|fri)/i],
[H, 'drink', DRINK, '(?:weiss?|rot)?wein|branntwein|weinbrand|likor|bier|biere|kirsch(?:wasser)?|obstler|schnaps|vins? (?:blanc|rouge|rose)|rhum|eau de vie|marc de [a-z]+|burgundy marc|aguardiente|jerez|birra|liquore|acquavite|vinho|cerveja|aguardente|conhaque|sarap|bira|raki|arak|tuak|wijn|jenever|brandewijn|likeur|wino|piwo|wodka|spirytus|nalewka|brannvin|akvavit|likier|palinka|rakija|rakia|slivov[a-z]+|tuica|soju|ruou', /magic\s+$/i, /^\s*(?:vinegar|flavou?r)/i],
[M, 'enzymes', '', 'presure|cuajo|caglio|coalho|labferment|(?:natur|kalbs)lab|labextrakt|stremsel|podpuszczka|osteloype|peynir mayasi|s[iy]ridlo|sirilo'],
[D, 'carmine', 'A red color made from insects.', 'kermes|(?:c\\.?i\\.? ?(?:no\\.? ?)?)?75470|karmin[a-z]*|carmin|carminic|carminio|carmim|cochenille|cochinilla|koschenille'],
[D, 'shellac', 'A shiny coat made from the resin of an insect.', '(?:c?o[a-z]{0,2}f?[a-z]{0,2}ct[a-z]*|conf[a-z]{0,2}c[a-z]{3,10})(?:[^a-z0-9()\\[\\]]{1,2}sd?)?[^a-z0-9()\\[\\]]{1,3}gla(?:ze[sd]?|ce|ss|re)|conf[^a-z0-9()\\[\\]]{0,2}s glaze|schellack|schelak|gomme[- ]laque|goma laca|gommalacca|s[zh]?elak|gomalaka'],
[H, 'drink', DRINK, 'liquors?', /(?:\b(?:ch[a-z]*c[a-z]*|coc(?:oa|ao|o|a)?s?|cac[a-z]{1,3}),?|steep|malt|coffee)\s+$/i],
[H, 'drink', DRINK, 'spirits?', /(?:distilled|neutral|grain|grape)\s+$/i, /^\s*vinegars?\b/i],
[H, 'drink', DRINK, 'malt beverages?', /non[- ]?alcoholic\s+$/i],
[H, 'drink', DRINK, "whisky|everclear|moonshine|rosolio|michiu|sauternes?|creme de (?:menthe|cacao|cocoa|cocao|cassis|violette|noyaux|banane|mure)|irish cream|baileys|frangelico|chambord|sangria|mead|southern comfort|(?:hard|spiked) (?:(?:apple|pear|peach|sweet|iced?|black|green|cranberry|cherry|berry|orange|ginger|mango|citrus|lime|lemon|strawberry|raspberry|blueberry|pineapple|craft|dry|fruit|sparkling) ){0,2}(?:ciders?|seltzers?|lemonades?|limeades?|teas?|sodas?|kombuchas?)|shao ?xing|shao hsing|huangjiu|baijiu|shochu|makgeolli|arrack|ouzo|sambuca|pastis|pernod|anisette|cachaca|pisco|armagnac|calvados|zinfandel|sauternes|moscato|malbec|tempranillo|syrah|shiraz|brandied|advocaat|drambuie|galliano|jagermeister|guinness|bacardi|hennessy|jack daniel'?s|jim beam|cerveza|vino|kasu|(?:india |double |hazy |session )?ipa|india pale ale|hefeweizen|weissbier|weizenbier|doppelbock|dunkel|saison|gueuze|lambic|kriek|witbier|pilsener|home ?brew|craft (?:beer|brew)|bourbons|rums|tequilas|vodkas", null, /^\s*(?:vinegar|hops?|style|mustard)\w*/i],
[H, 'meat', SLAUGHTER, '(?:stearates?|stearic acid|glycerine?|glycerol|glycerides) [(](?:from )?(?:bovine|cattle)[)]'],
[H, 'meat', SLAUGHTER, "(?:(?:cow|ox|cattle|calf|calves|sheep|goat|ewe|bull|bovine|ovine|caprine|animal|yak|moose|caribou|antelope|partridge|pigeon)(?:'?s)? (?:fats?|skins?|hides?|feet|foot|tails?|tongues?|kidneys?|hearts?|stomachs?|intestines?|casings?|heads?|cheeks?|tendons?|ears?|hoofs?|hooves|trotters?|marrow|necks?|legs?|shanks?|wings?|breasts?|ribs?|cartilage|gall(?:bladders?)?|bile|lungs?|brains?|spleens?|udders?|testicles?)|(?:buffalo|horse|camel) (?:fats?|skins?|hides?|feet|tongues?|kidneys?|hearts?|stomachs?|intestines?|casings?|tendons?|marrow|cartilage|bile))(?! (?:mushrooms?|tomato(?:es)?|cabbages?|carrots?|peppers?|fish|lettuce)\\b)|beet ?fat|beefat|beet tallow|crac?klins|cra(?:c|k)lings|cracklens"],
[H, 'pork', 'Meat from a pig.', "park (?:fat|skins?|rinds?|bell(?:y|ies)|loins?|shoulders?|meat|sausages?|stock|broth|livers?|gelatine?|hocks?|butts?|ribs?|chops?|cracklings?)|sow(?:'?s)? (?:fat|skins?|feet|ears?|tails?|bell(?:y|ies)|casings?|meat)"],
[H, 'meat', SLAUGHTER, 'fats? (?:(?:is |are )?(?:of|from) )?(?:bovine|cattle)(?: origin| sources?)?|fats? (?:is |are )?(?:of|from) (?:an? |the )?(?:cows?|ox(?:en)?|sheep|goats?|calves)|fats? [(](?:bovine|beef|cattle|cows?|ox|sheep|goats?|lamb)(?: fat| origin)?[)]|bovine (?:origin|sources?)', /\b(?:milk|whey|colostrum|casein\w*|lactoferrin|lactose|cream|butter ?(?:fat)?|dairy|cheese|rennet\w*|enzymes?|immunoglobulins?)\b[^,;]{0,40}$/i],
[D, 'sea', 'From the sea, but not a fish. Muslims differ on it.', 'calms? (?:meat|juice|broth|extract|powder|base|stock)|(?:shell ?fish|crustaceans?|mollus[ck]s?) (?:extract|powder|broth|stock|base|paste|juice|concentrate|flavou?r(?:s|ings?)?)'], // clams
[D, 'bitters', 'Mostly made with alcohol. The label does not say.', 'rompope'],
[D, 'dflavor', 'The label calls this a flavor. It does not say if alcohol is in it.', '(?:porter|scotch|(?:blue )?cura[c\u00e7]ao|margarita|mojito(?: (?:mint|lime))?|daiquiri|mimosa) flavou?r(?:s|ings?|ed)?', /butter[- ]*$/i],
[D, 'mflavor', 'The label calls this a flavor. It does not say if real meat is in it.', 'beefy|meaty'],
[M, 'dough', '', 'e ?1101|e ?1104|proteases?|proteinases?|peptidases?|phospholipases?|trypsin|chymotrypsin|pancreatin|pancrelipase', /\b(?:papaya|pineapple|aspergillus|bacillus)\s+$/i],
[M, 'enzymes', '', 'coagulants?|coagulating enzymes?|curdling agents?', /\b(?:mineral|calcium|nigari|tofu|soy(?:bean)?|protein|glucose|magnesium|chloride|sulfate|as an?|\()\s*$/i],
[M, 'lipo', 'Made with enzymes. The label does not say where they come from.', 'lipolyzed(?: [a-z]+){0,2} (?:butter(?: ?fat| oil)?|cream|milk ?fat|milk)', /non[- ]\s*$/i],
[H, 'blood', 'Blood is haram.', '(?:bovine )?serum albumin|bovine serum|animal plasma|plasma proteins?'],
[D, 'other', 'Usually made with gelatin. The label does not say.', 'jell-?o', null, /^\s*(?:brand|flavou?r)/i],
[D, 'other', 'From an animal. The label does not say how it was made.', 'keratin|elastin|placenta|(?:(?:velvet|deer|elk) )+antlers?(?: velvet)?|antler velvet|heme iron(?: polypeptides?)?'],
[D, 'other', 'Often a cooking wine with salt. The label does not say.', 'fermented rice seasonings?'],
[D, 'free', 'The label says it holds no alcohol. A trace can stay.', '(?:non[- ]?alcoholic|alcohol[- ]free|de-?alcoholi[sz]ed|alcohol[- ]removed) (?:(?:red|white|rose|sparkling|craft|dark|light|brut) ){0,2}(?:wines?|beers?|ales?|lagers?|stouts?|champagne|prosecco|fermented (?:grape|apple) (?:juice|must))'],
[D, 'kombucha', 'A fermented drink. It holds a little alcohol by nature.', 'fermented (?:pineapple|apple|grape|pear|plum|fruit|coconut|sugar ?cane) (?:juice|must|drink|beverage|water|sap)'],
[D, 'soy', 'Brewing makes a little alcohol by itself. Scholars differ on it.', 'soysauce'],
[D, 'barrel', 'Aged in a barrel that held alcohol. The label does not say if any of it is left.', '(?:bourbon|whiske?y|scotch|rum|wine|brandy|tequila|cognac|sherry|beer)[- ](?:barrel|cask|oak)(?:s|ed)?(?:[- ]aged)?|aged in (?:[a-z]+ ){0,3}(?:bourbon|whiske?y|rum|wine|brandy|tequila|cognac|sherry) (?:barrels?|casks?)'],
[D, 'trace', 'The label says there is only a little alcohol in it.', '(?:less than|under|below|up to|maximum|max) \\d[\\d.]* ?%(?: [a-z]+){0,2} alcohol|traces?(?: amounts?)?(?: of)? alcohol|naturally occurring alcohol'],
[D, 'kombucha', 'A fermented drink. It holds a little alcohol by nature.', 'kombucha|kvass|tepache'],
[D, 'bitters', 'Mostly made with alcohol. The label does not say.', '(?:(?:aromatic|angostura|cocktail|orange) )*bitters'],
[D, 'vanilla', 'The taste of vanilla beans, pulled out with alcohol.', '(?:pure |natural |organic )*(?:vanilla(?: beans?)? extractives?|vanilla beans extracts?|extract(?:ive)?s? of:? (?:[a-z]+ ){0,2}vanilla(?: beans?)?)'],
[D, 'extract', 'Often made with alcohol. The label does not say.', '(?:pure |natural |organic )*extracts? of:? (?:(?!(?:and|with|in|from)\\b)[a-z]+ ){0,2}(?:almonds?|lemons?|oranges?|peppermint|mint|coffee|rum|maple|anise|hazelnuts?|cinnamon)(?! (?:balm|grass|verbena|myrtle|peels?|juice|zest|leaf|leaves|bark|blossoms?|flowers?|beans?|oils?|flavou?rs?)\\b)'],
[D, 'sea', SEA, '(?:(?:dried|cooked|smoked) )*(?:clams?|shrimps?|prawns?|crabs?|crab ?meat|lobsters?|crawfish|crayfish|langoustines?|langostinos?|oysters?|mussels?|scallops?|squid|octopus|calamari|cuttlefish|abalone|geoduck|conch|whelks?|krill|snails?|escargots?|sea cucumbers?|jelly ?fish|sea urchins?|cockles?|periwinkles?)(?: (?:meat|juice|extract|sauce|paste|powder|oil))?', /imitation\s+$/i, /^\s*(?:apples?|mushrooms?|crackers?|shells?|plants?|boil|seasoning)\b/i],
[D, 'insect', 'Made from insects. Scholars differ on it.', '(?:crickets?|mealworms?|grasshoppers?|chapulines|silkworms?|insects?)(?: (?:powder|flour|protein|larvae|pupae))?', null, /^\s*(?:filling|pies?|cookies?|mint|cakes?|bars?|brownies?|fudge|ice cream|flavou?r\w*)\b/i], // a grasshopper pie is mint and cocoa
[D, 'manteca', 'A fat that is often from a pig. The label does not say.', 'manteca', null, /^\s*(?:vegetal|de (?:cacao|cerdo|puerco|cacahuate))\b/i],
[D, 'other', 'Often from an animal. The label does not say.', 'chondroitin(?: sulfate)?|castoreum|civet|ambergris|musk|mincemeat|glandulars?'],
[D, 'other', 'Often made from shellfish. The label does not say.', 'glucosamine(?: (?:sulfate|hydrochloride|hcl))?'],
].map(([level, kind, why, words, before, behind]) => ({ level, kind, why, re: rx(words), before, behind }));
const GROWN = /\b(?:(?:carrot|onion|celery|mirepoix|leek|garlic|cabbage|tomato(?:es)?|corn|mushrooms?|chick ?peas?|chikpea|garbanzo|bean|lentil|beet|truffle|apple|fennel|parsnip|pumpkin|squash|kelp|kombu|seaweed|miso|coconut|ginger|shallot|shiitake|porcini|yeast|barley|root|herb|relish|pepper|vegg?[a-z]*|vega?t[a-z]*|plants?|fermentation)(?: flavou?red)?|(?:vegan|vegetarian|plant[- ]based|vegetable)(?: [a-z]+){0,3})[ -]+(?:(?:protein|soup|base) )?$/i;
const SWUM = /\b(?:tunas?|skipjack|salmon|cod|cod roe|pollo[ck]k|pollack|bonito|anchov(?:y|ies)|fish|halibut|snapper|haddock|sardines?|mackerel|trout|eel)(?: soup)?[ -]+$/i, OF_FISH = /^ (?:of|from) (?:the )?(?:tuna|salmon|cod|fish|bonito)$/i;
const SHELLS = /\b(?:scallops?|cockles?|abalones?|cuttlefish|clams?|calms?|crabs?|lobsters?|shrimps?|oysters?|mussels?|squid)(?: soup)?[ -]+$/i, OF_SHELL = /^ (?:of|from) (?:the )?(?:clams?|lobsters?|crabs?|shrimps?|oysters?|mussels?|scallops?)$/i;
const MEATFREE = /\b(?:vegan|vegetarian|plant[- ]based|meat ?less|meat[- ]?free|chik'?n|gardein|tofurky|lightlife|incogmeato|quorn|loma linda|field roast|beyond (?:meat|burger|beef|sausage|chicken|steak)|impossible (?:burger|beef|meat|sausage|pork|chicken|foods?))\b(?![- ](?:fed|diet|feed))/i;
const PLANT_PART = /\b(?:textured|soya? protein|soy flour|(?:wheat )?gluten|wheat protein|(?:pea|faba|fava|mung bean|rice|potato|chickpea|vegetable) protein|tofu|tempeh|seitan|mycoprotein|jackfruit|konjac)\b/i;
const TASTES = /^(?:[- ](?:base|fat|extract|broth|stock|cheese|type|style|fat type|ribeye|bone))*[- ]flavou?r(?:ing|ed)?\b(?!s)|^[- ]rub\b|^(?: (?!(?:and|with|in|plus|or)\b)[a-z]+)? seasoning\b/i;
const POURED = /^(?:[- ](?:wine|whiske?y|bourbon|rum|scotch|brandy|liqueurs?|liquors?|beer|ale|stout|cream|kentucky|tennessee|irish|straight|type|style|brand))*[- ]flavou?r(?:s|ings?|ed)?\b/i;
const ADJ = '(?:(?:organic|fresh|frozen|natural|all|boneless|bone[- ]in|skinless|skin[- ]on|raw|uncooked|cooked|fully|smoked|hickory|dried|aged|cured|uncured|seasoned|marinated|sliced|diced|chopped|shredded|pulled|ground|lean|whole|premium|usda|choice|prime|halved|braised|roasted|grilled|breaded|crispy|fried|grass[- ]fed|free[- ]range|sweet|dry|ruby|tawny|white|red|imported|domestic|mild|sharp|baby|low[- ]moisture|part[- ]skim|natural|and|&)[ -]+)*';
const POUR = '(?:(?:organic|natural|dry|sweet|semi|white|red|rose|ruby|tawny|sparkling|aged|salted|reduced|cooking|table|dessert|cream|california|californian|napa|spanish|italian|french|german|portuguese|chilean|australian|american|irish|english|belgian|scottish|baltic|imperial|coffee|chocolate|milk|oatmeal|robust|smoked|vintage|blue)[ -]+)*';
const alone = (words, first = ADJ, last = '') => new RegExp(`^[^a-z]*${first}(${words})${last}[^a-z]*$`, 'i');
const ALONE = [
[H, 'meat', SLAUGHTER, 'roosters?|wild game|pan drippings?|squirrel|raccoon|rattlesnake|antelope|caribou|yak|flat irons?|eye of round|(?:top|bottom) rounds?|chateaubriand|porterhouse|(?:ny|new york) strips?|strip ?loins?|rib ?roast|st\\.? louis (?:style )?(?:spare ?)?ribs|osso ?buco|london broil|buffalo|chuck|chops?|loins?|tenderloins?|(?:(?:loin )?back |baby back |spare ?|short )?ribs|boudin|tasso|wagyu|kobe|angus|kidneys?|hearts?|tongues?|marrow|feet|wings?|wingettes?|drumm?ettes?|drumsticks?|thighs?|breasts?|shanks?|flank|necks?|neck ?bones?|brains|spleen|cow ?heels?|tri[- ]?tip|beef ?steaks?|(?:pot|rump|chuck) roast|short loins?|cabrito|lengua|tripas|cabeza|suadero|chuletas?|costillas|tasajo|higado|conejo|drippings?|rendered fat|hocks?|partridge|hare|iberico|pata negra'],
[D, 'other', 'Mostly made with meat. The label does not say.', 'gravy|patties|tenders|nuggets|cutlets?|skins?|medallions|pate|casings?|menudo|patty|burgers?|schnitzels?|escalopes?|corn ?dogs?|taquitos?|k[oe]ft[ae]s?|kafta|kibbeh|keema|albondigas|[gk]albi|bulgogi|yakitori|gyudon|karaage|sisig|mechado|bulalo|cassoulet|coq au vin|carpaccio|tartare|mince|white pudding|mondongo|picadillo|kishka|kiszka|brats?|galantin[ae]|(?:lil |little )?smokies|bangers?|saveloys?|haslet|polony|kranskys?|chipolatas?|(?:smoked|hot) links|weenies|bolognese(?: sauce)?|ragu|faggots?|scotch eggs?|luncheon loaf|pibil|adobada|(?:olive|pimento) loaf|breakfast links?|bovril|bakkwa|rousong|chicharon'],
[D, 'shellac', 'A shiny coat or a red color made from the resin of an insect.', '(?:(?:refined|food grade|red|natural|purified|bleached|dewaxed) )?lac(?! ?\\d)(?: (?:colou?r|dye|extract))?'],
[H, 'pork', 'Meat from a pig.', "(?:(?:back|streaky|smoked|unsmoked) )*rashers?|cochinita(?: pibil)?|streak o[f'\u2019]? ?lean|" + 'flask|ister|tonkatsu|chash?u|hog ?maws?|chitlins|souse|zampone|lonza|piglet|pernil|cueritos'],
[H, 'blood', 'Blood is haram.', 'plasma|dinuguan|moronga|kaszanka'],
[H, 'drink', DRINK, 'licor|vin|cassis|spirits?|chartreuse|umeshu|lillet|applejack|tia maria|vin santo|asti spumante|hua ?diao'],
[H, 'drink', DRINK, 'port|porter|bock|burgundy|chablis|claret|scotch|sherry|michiu|cura[c\u00e7]ao|cava|bordeaux|beaujolais|rioja|barolo|soave|lambrusco|spumante|sangiovese|gewurztraminer|semillon|viognier|muscadet|albarino|chenin blanc|grenache|mourvedre|primitivo|nebbiolo|barbera|valpolicella|amarone|montepulciano|gruner veltliner|torrontes|carmenere|petit verdot|tokaji?|retsina|gluhwein|aquavit|metaxa|benedictine|midori|cynar|fernet|st[. ]*germain|pulque|budweiser|heineken|corona(?: extra)?', POUR, '(?: (?:wine|beer|reduction|reserva|riserva|superiore|doc|docg))*'],
[M, 'cheese', 'Cheese is made with enzymes. The label does not say where they come from.', 'swiss|jack|comte|cheshire|lancashire|oaxaca|american|leicester|gloucester|quesadilla|piave|tomme|cantal|grana|chihuahua'],
].map(([level, kind, why, words, first, last]) => ({ level, kind, why, re: alone(words, first, last), pours: !!first }));
const TREATED = /^[^a-z]*(?:(?:ingredients?|contains?|containing|chicken|turkey|beef|pork|meat|ham|bacon)\b[ :]*)*(?:dry )?(?:cured?|rubbed|coated|marinated|basted|injected|brined|enhanced|glazed|breaded|battered|pre-?dusted|seasoned|based)[ -]*(?:with|in)\b/i;
const SOLUTION = /\b(?:up to|nte|with|contain(?:s|ing)?|exceed)\b[^.;,]{0,24}\d[\d.]* ?%[^.;,]{0,40}\b(?:solution|marinade|brine)\b|\bsolution ingredients?\b|^[^a-z]*solution\b|\b(?:added|basting|injected|marinade|seasoning|curing) solution\b/i;
const EXTRA = /\b(?:solution|brine|marinade|cure|curing|rub|seasoning|coating|glaze|breading|breader|batter|pre-?dust|injection)s?(?: mix| packet| blend)?\s*(?:ingredients?\W*)?$/i; // a heading: these are the parts of what was put on it
const NITRITE = /\b(?:sodium|potassium) ?nitrites?\b|\be ?(?:249|250)\b|\bcuring salts?\b/i, NITRATE = /\b(?:sodium|potassium) ?nitrates?\b|\be ?25[12]\b/i; // nitrite only stands in cured meat and fish, nitrate in cheese too
const ADDED = /\b(?:(?:sodium|potassium) ?(?:lactate|diacetate|erythorbate|nitr[ia]te|(?:tri)?poly ?phosphates?|hexametaphosphate|phosphates?)|cultured celery|celery (?:juice )?(?:powder|concentrate)|celery juice|sodium tripoly ?phosphate)\b/i;
const BRINE = set('water salt sea sugar brown turbinado cane raw dextrose corn syrup solids honey maple molasses sodium potassium phosphate phosphates tripolyphosphate polyphosphate hexametaphosphate pyrophosphate acid lactate diacetate acetate chloride erythorbate ascorbate nitrite nitrate vinegar distilled white cultured celery juice powder natural flavor flavors flavoring flavorings smoke hickory hardwood smoked liquid spice spices garlic onion pepper black red paprika modified food starch potato tapioca carrageenan hydrolyzed soy soybean wheat protein yeast extract autolyzed rice flour lemon concentrate cherry caramel color solution contains containing contain less than the following and with for each one more added marinade gum xanthan maltodextrin monosodium glutamate propionate benzoate citrate citric turkey ham beef pork bacon organic pure ingredients broth isolate concentrated dried dehydrated monohydrate extractives oleoresin rosemary');
const FISHY = 'fish|salmon|tuna|cod|pollock|pollack|haddock|whiting|tilapia|catfish|swai|basa|trout|herrings?|mackerel|sardines?|anchov(?:y|ies)|halibut|flounder|sole|perch|pike|bass|snapper|mahi|swordfish|hake|carp|eel|roe|caviar|surimi|pangasius|whitefish|mullet|smelts?|sprats?|kippers?|lox|grouper|monkfish|cobia|barramundi|aku|bonito|sturgeon|sablefish|char|shrimps?|prawns?|crabs?|lobsters?|clams?|scallops?|squid|calamari|octopus|mussels?|oysters?';
const FROM_SEA = new RegExp(`\\b(?:${FISHY})\\b`, 'i'), KEEPS = new RegExp(`\\b(?:${FISHY}|(?:whole |skim |nonfat |pasteurized |cultured )*(?:milk|cream)|cheese|eggs?|tofu|tempeh|seitan|(?:wheat|enriched|unbleached) flour|textured [a-z]+ (?:protein|flour)|daikon|radish)\\b`, 'i'); // foods that are cured or carry these salts themselves
const OTHER_FOOD = new RegExp(`\\b(?:${FISHY}|tofu|tempeh|seitan|mushrooms?|vegetables?|olives?|potato(?:es)?|onions?|cauliflower|broccoli|carrots?|peppers|tomato(?:es)?|beans?|chickpeas?|rice|pasta|noodles|nuts?|peanuts?|almonds?|cashews?|pecans?|walnuts?|pistachios?|raisins?|cranberries|dates|figs|seeds?|milk|eggs?|cheese|cucumbers?|cabbage|jackfruit|artichokes?|avocados?|corn|seaweed|pretzels?|plantains?)\\b`, 'i');
const GRAIN = set('malt malted malts barley wheat rye oats oat corn maize rice millet sorghum buckwheat grain grains spelt adjuncts grist select pale caramel roasted caramelized munich pilsner vienna crystal');
const BREWED = set('water filtered purified mineral spring carbonated hop hops yeast yeasts ale lager brewers koji aspergillus oryzae sugar sugars cane beet honey salt sea organic and or with contains contain ingredients may from extract extracts natural flavor flavors flavour color colour citric acid lactic ascorbic phosphoric carbon dioxide co2 sulfites sulphites sulfite metabisulfite potassium grapes grape must apple apples pear pears juice concentrate fruit cherries raspberries cranberries strawberries peach apricot orange peel coriander herbs spices syrup fructose glucose dextrose corn high enzymes enzyme glutinous sweet sticky steamed fermented starter puree one more of the an a hallertau citra cascade');
const NAMED = 'co-?jack|danish blue|cambozola|kaseri|graviera|butterk[a\u00e4]se|idiazabal|tetilla|cheddar|chedder|mozzarella|mozarella|mozzarela|parmesan|parmesean|parmigiano(?:[- ]reggiano)?|(?:pecorino )?romano|pecorino|gouda|provolone|asiago|havarti|feta|brie|camembert|gorgonzola|roquefort|stilton|cheez(?: whiz)?|caciocavallo|scamorza|stracchino|taleggio|kefalotyri|kasseri|m[iy]zithra|bocconcini|reblochon|tilsit(?:er)?|(?:red )?leicester|(?:double )?gloucester|wensleydale|caerphilly|morbier|montasio|crescenza|robiola|quesillo|asadero|kashkaval|sulu?guni|a[ck]kawi|akawi|nabulsi|mimolette|grana padano|parmigiana|port salut|chevre|pepperjack|maasdam|bellavitano|manchega|shropshire|leerdammer|queso|muenster|monterey jack|monterrey jack|pepper ?jack|colby(?:[- ]jack)?|gruyere|emmental(?:er)?|manchego|edam|cotija|queso(?: (?:fresco|blanco|quesadilla|anejo|oaxaca|dip))?|halloumi|fontina|burrata|limburger|raclette|jarlsberg|boursin|velveeta|fromage|formaggio|cheesecakes?';
const YOUNG = 'cream cheese|neufchatel(?: cheese)?|cottage cheese|farmers?\'?s? cheese|ricotta(?: cheese)?|mascarpone(?: cheese)?|quark|paneer';
const CHEESE = rx(`(?:(?:sharp|mild|extra|aged|white|yellow|hard|shredded|grated|low[- ]moisture|part[- ]skim|pasteurized|process(?:ed)?|dried|dehydrated|natural|real|organic|nonfat|low[- ]fat|reduced[- ]fat|enzyme[- ]modified|goat|sheep|blue|bleu|swiss|american|jack|italian|mexican|string|granular|imitation|(?:${NAMED})(?:,? and|,| &)?) )*(?:${YOUNG}|cheeses?(?: powders?| curds?| crumbles| blend| product| food| sauce)?|${NAMED})(?: cheeses?(?: powder| product)?)?`);
const FRESH = new RegExp(`(?:${YOUNG}|cheesecakes?)`, 'i'), DAIRY = /\b(?:milks?|creams?|whey|casein\w*|buttermilk|curds?|cheeses?|cultures?|enzymes?|rennets?)\b/i;
const NOT_CHEESE = /(?:vegan|plant[- ]based|dairy[- ]free|non[- ]?dairy|cashew|almond|soy|tofu|nut|vegetarian|no|without|not|head)[- ]\s*$/i;
const NO_CHEESE_BEHIND = /^(?:[- ]free\b|\s*(?:cultures?|starter|cloth|beans?|enzymes?)\b|\s*(?:type |style |alternative )?(?:vegan|plant[- ]based|dairy[- ]free|non[- ]?dairy)\b)/i, INSTEAD = /^\s*(?:[- ]?(?:style|type) )?(?:cheese )?(?:alternatives?|substitutes?|analog(?:ue)?s?|replacers?)\b/i, SEASONED = /^(?: (?!(?:and|with|in|plus|or)\b)[a-z&]+){0,3} seasoning\b/i, TASTE = /^[- ]?\s*(?:flavou?r\w*|(?:style|type)(?: flavou?r\w*)?|seasoning flavou?r)\b/i;
const FINE_INSIDE = new RegExp(`\\b${FINE}(?:[- ]+(?:derived|based|sourced?|produced|origin|type|grade|milk|clotting|coagulating|cheese|non[- ]gmo|organic|and|or|&|${FINE}))*[- ]+(?:rennets?|enzymes?|coagulants?|lipases?|chymosin|rennin|pepsin)`, 'i');
const MADE_FINE = new RegExp(`\\b(?:enzymes?|rennets?)(?: used)?(?: in (?:the |our |this |these |all )*(?:cheeses?|products?))?(?: (?:is|are)(?: all)?(?: (?:made|derived|produced|sourced|obtained))?| (?:that )?comes?)(?: only| solely)?(?: with| using| from| of| by)?(?: only| an?| the)? ${FINE_AFTER}(?: (?:sources?|origin|rennets?|enzymes?|derived|based|fermentation)\\b|\\s*(?:[^a-z\\s]|$))|\\bcheeses?(?: used)?(?: in (?:the |our |this |these |all )*products?)? (?:is|are) (?:made|produced)(?: only)?(?: with| using| from)(?: only)? ${FINE_AFTER}(?:[- ](?:derived|based))? (?:rennets?|enzymes?|coagulants?)`, 'i');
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
const foods = (t, n) => { const w = tokens(n.name, 0, n.name.length).filter(x => x.w.length > 2); return w.length > 0 && w.length < 12 && w.some(x => FOOD.has(x.w) || NUMBER.test(x.w) || STRICT[x.w] || FOOD.has(x.w.replace(/s$/, ''))) && w.filter(x => known(x.w)).length * 2 >= w.length && !/\d\s?(?:g|mg|mcg)\b/i.test(n.name); };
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
if (/(?:following|these|other|natural|bioengineered|contains?|of|and|or|with|the)\s+$/i.test(before) || (!colon && /(?:simple|real|quality|wholesome|clean|better|best|finest|premium|\d|few|only|good|great|pure|fresh|basic|key|main|same|all|our|your|no|zero|artificial)\s+$/i.test(before)) || !(colon || (/(?:^|[\n.)\]:;])\s*$/.test(before) && /^\s*[.-]?\s+(?!(?:are|is|used|that|which|from|may|in|and|or|of|for|with|to|not|on|we)\b)[a-z(]/i.test(behind)))) return;
const title = /[^\n.,;:)\]]*$/.exec(before)[0].length; // "Beef Patty Ingredients:" is a title, not the end of the list before it
marks.push({ at: s - (title < 60 ? title : 0), to: e + (colon ? colon[0].length : /^\s*[.-]?/.exec(behind)[0].length), kind: 'list' });
});
each(STOP, t, (s, e) => {
const a = t.lastIndexOf('(', s), z = t.indexOf(')', e);
if (!(a > t.lastIndexOf(')', s) && s - a < 40 && z > 0 && z - e < 60 && !/\n/.test(t.slice(a, z)))) marks.push({ at: s, to: e, kind: 'other' }); // "figs (product of Turkey), rice flour" goes on
});
each(SHOP, t, (s, e) => marks.push({ at: s, to: e, kind: 'shop' }));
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
for (const z of out) z.list = z.kind === 'list' || (z.kind === 'shop' ? false : z.kind === 'cook' ? /\([^()]{3,},[^()]+\)|\d ?% or less/i.test(t.slice(z.s, z.e)) && looks(t, z, 3) : looks(t, z, headed || z.kind === 'other' ? 3 : 2));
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
const HALF = set(`les bioengineer bioengin ace acetyl acidi add addition additional ala alaska algin alkal all alt alum ancho anti apo art at bacteria bag balsamic bar base batter be bee beta bifido bit bitter black bleach boil
bone bread brew brown bulgar bun butyl can cap carb carbon carboxy carboxymethyl card care caroten carrageen case casein cat cell chai char chick chill chip choc choco choi cid class
coco colo colori com con conc confection confectioner consist cook cor corn cotton cracker crisp crumb crumble crunch crush crust crystal culture cum cup cure date dehydrate del demi
diacetyl dice diet digest dil dimethyl dip dough dragon dust dutch ear enhance every extend extra eye fair farm ferment filter fin flat flavori flax flow follow fraction fresh fructo
full fun gala galanga gel genetic glucan glucona gold golden gran grape great grill guar han hand hard has hexameta hom hull hydro hydrogen hydroxy ice improve incl info ing inhibit
instant is isomalt it jam jun kid kombu lacto light live locus long lot low mac maca macaron mali malt malto marc marion masa mash max may mayo meta methyl micro mil mill min mini mix
mod moist mon monk multi must nat nata nestl niacin no north nut nutrition oat occur oleo on org ortho oryza out pack pal palm pan panca par part parts passion past paste pasteurize pea
pear pearl pen per phyllo pie pig pine pit plant polish poly pop poppy pot pre predust prep preserve press pro process produce propyl protect puff pure pyro raisin rape reb reconstitute
reduce rib ribo ripe roast roll roma roman roquefort rose rub sal salmo san saute scramble sea season see sel select semi shea shell short shred silica silico silicon skim skin skip
slice snow soft sour south soy sprout stabilize standard star steam stearin stick stone straw sub sun super sweet tart tat tender tetra texture thai thamin thiamin thiamine thick thicken
this thread toast top trans tri tripoly tube ultra unsweet use veg vega vine vit way we whip wild wrap you`);
const LETTER = /\b(?:(?:pro)?vitamins?|type|grade|group|coq|coenzyme)\s+(?:[a-z]\d*(?:\s*(?:,|and|&|\/)\s*)+)*$/i, half = w => HALF.has(w) || (!FOOD.has(w) && !SAID.has(w) && HALF.has(w.replace(/s$/, '')));
function broken(t, z, tree, photo) {
const x = t.slice(z.s, z.e), end = x.trimEnd(), last = /[a-z]+$/i.exec(end), first = /^\W*([a-z]+)/i.exec(x);
if (/\.\.\.|\betc\b/i.test(x)) return true;
if (!z.shut && !/\.[\s,;]*$|[*+^\u2020\u2021]\s*(?:(?:certified|indicates|denotes|=|are|is)\s*)*organic$/i.test(end)) {
if (/[,;:(\[&\/-]$/.test(end) || (last && (MORE.has(last[0].toLowerCase()) || starts(last[0]) || (photo && (half(last[0].toLowerCase()) || (last[0].length < 3 && !LETTER.test(end.slice(0, -last[0].length)))))))) return true;
if (tree.left && !/[)\]][^)\]]{40}/.test(t.slice(tree.from, z.e))) return true; // a bracket that never closes, unless somebody just forgot to close it
}
if (!z.opened && (/^\s*[,;)\]&\/]/.test(x) || tree.early || (first && finishes(first[1])))) return true;
const rows = x.split('\n').filter(l => /[a-z]/i.test(l)); // the picture ends in the middle of the words
if (x.split('\n').some((l, i) => i > 0 && /^\s*(?:[,;]|\.\s*$)/.test(l))) return true; // no printed line begins with a comma
return rows.length > 1 && rows.some((l, i) => {
const a = /[a-z]+$/i.exec(l.trimEnd()), b = /^\s*([a-z]+)/i.exec(l);
return (i < rows.length - 1 && a && starts(a[0])) || (i > 0 && b && finishes(b[1]));
});
}
const STATE = '[ \\t]*,?[ \\t]*\\n?[ \\t]*(?:a[klrz]|c[aot]|d[ce]|fl|ga|hi|i[adln]|k[sy]|la|m[adeinost]|n[cdehjmvy]|o[hkr]|p[ar]|ri|s[cd]|t[nx]|ut|v[at]|w[aivy])\\b\\.?[ \\t,]*\\d{5}(?!\\d)';
const TURKISH = '(?:istanbul|ankara|izmir|bursa|konya|gaziantep|kayseri|eskisehir|karaman|adana|mersin|manisa|denizli|antalya|kocaeli|sakarya|samsun|trabzon|malatya|aydin|balikesir|corum|diyarbakir|hatay|izmit|tekirdag|canakkale|mugla|afyon(?:karahisar)?|isparta|giresun|rize|nevsehir|duzce|edirne|kirklareli|yalova|kutahya|sivas|tokat|elazig|mardin|osmaniye|kahramanmaras|sanliurfa|tuzla|esenyurt|beylikduzu|hadimkoy|gebze|umraniye|kemalpasa|inegol|akhisar|torbali|menemen|nizip|silivri|corlu|cerkezkoy|a\\. ?s\\.|sti\\.|tic\\.)';
const ADDRESS = [
`\\b(?:buffalo|antelope|caribou|madeira(?: beach)?|malaga|bourbon|colby|muenster|munster|burgundy|sherry|weiner|pigeon|turkey|duck|chicken|wing)${STATE}`,
'\\bbuffalo[ \\t]*,?[ \\t]*n\\.?y\\b|\\bduck,[ \\t]*nc\\b|\\bangus,?[ \\t]+(?:ontario|on[ \\t]+[a-z]\\d)',
'\\b(?:elk|deer|goose|ducks?|turkey|buffalo|rabbit|quail|pheasant|moose|bear|horse|pigeon|antelope|caribou|bison)[ \\t]+(?:grove|park|creek|lodge|lake|river|mound|ridge|springs?|valley|village|station|island|falls|gap|mountain|forge|meadows?|heights|crossing|hollow|canyon|county|hill|beach)\\b',
"\\bham lake\\b|\\brib (?:lake|mountain)\\b|\\brum river\\b|\\bbrandy station\\b|\\blamb'?s grove\\b|\\bmadeira beach\\b|\\bbeer[- ]?shev?a\\b|\\bbeer[- ]sheba\\b",
`\\belk[ \\t]+(?:city|horn|point|garden|rapids|run)${STATE}`,
`\\b\\d{2,6}[ \\t]+(?:(?:[nsew]\\.?|north|south|east|west|old|new|upper|lower)[ \\t]+)?(?:[a-z][a-z.']*[ \\t]+)?(?:elk|deer|goose|duck|turkey|buffalo|rabbit|quail|pheasant|moose|lamb|ham|sherry|brandy|rum|bison|wine|beer|lager|bourbon|port|butchers?|parmesan|romano|colby)(?:'s)?(?:[ \\t]+[a-z]+)?[ \\t]+(?:street|st|road|rd|avenue|ave|drive|lane|ln|blvd|boulevard|parkway|pkwy|highway|hwy|turnpike)\\b(?=\\.?[ \\t]*(?:$|[\\n,;.#]|suite|ste\\b|unit|(?:[a-z.']+[ \\t]+){0,2}[a-z.']+${STATE}))`,
'\\b(?:bourbon|sherry|buffalo|elk|deer|turkey) (?:street|road|lane|avenue|ave|blvd)\\b',
'\\bbologna[ \\t]*(?:\\(bo\\))?[ \\t,/-]+ital(?:y|ia)\\b|\\bin chianti\\b|\\bla rioja\\b|\\btequila,?[ \\t]+jalisco\\b|\\bjerez de (?:la frontera|garcia|los caballeros)\\b|\\bkobe,?[ \\t]+(?:hyogo|japan)\\b|\\b(?:gouda|edam),?[ \\t]+(?:holland|(?:the )?netherlands)\\b',
'\\b(?:\\d{5}|\\d{4} ?[a-z]{2}|\\d{4}-\\d{3}|\\d{3}-\\d{4})[ \\t]+(?:bologna|cognac|marsala|bordeaux|chablis|cassis|barolo|jerez|porto|madeira|malaga|gorgonzola|asiago|camembert|roquefort|gouda|edam|munster|muenster|kobe)(?=[ \\t]*(?:$|[\\n,.(/-]))',
`\\b${TURKISH}[\\s,./()-]*turkey(?=\\s*(?:$|[\\n.;,)(/+]|tel|phone|www|made))|\\brepublic of turkey\\b|\\bturkey[ \\t]*[/(-][ \\t]*turk(?:iye|ei)\\b|\\bturkiye[ \\t]*[/(-][ \\t]*turkey\\b|\\bturkey[\\s,.;:()-]*(?:(?:tel|phone|fax)[.: ]*)?\\+ ?90\\b`,
"\\b(?:boar'?s head|lamb weston|pigs fly|wine country|honey ?baked ham(?=,? (?:company|co\\b|llc|inc\\b))|omaha steaks|cheesecake factory|chuck e\\.? cheese'?s?|romano'?s macaroni|meat church|bone suckin'?|bones coffee|gin[ -]gins?|ale[- ]8[- ]one|three little pigs|flying goose|mother goose|duck commander|chicken soup for the soul|steak '?n'? shake|beer nuts)\\b",
].map(x => new RegExp(x, 'gi'));
const AT_HOME = /\b(?:sanayi|gida|turkiye|san\. ?ve ?tic|ltd\. ?sti)\b|\+ ?90[ (]?\d|\.com\.tr\b/i;
function address(t) { // [from, to] of every such place; the letters are only folded one for one, so the places stay the same
const x = t.replace(/[\u2018\u2019]/g, "'").replace(/[\u0130\u0131]/g, 'i').replace(/[\u015e\u015f]/g, 's').replace(/[\u011e\u011f]/g, 'g').replace(/[\u00dc\u00fc]/g, 'u').replace(/[\u00d6\u00f6]/g, 'o').replace(/[\u00c7\u00e7]/g, 'c').replace(/[\u2013\u2014]/g, '-'), out = [];
for (const re of ADDRESS) for (const m of x.matchAll(re)) if (!/(?:\bc\.? ?i\.?|\be|\bins|\bno\.?|#|\b(?:red|yellow|blue|green|orange|lake|starch|color|colour))\s*$/i.test(x.slice(Math.max(0, m.index - 9), m.index))) out.push([m.index, m.index + m[0].length]); // "E 1422" is no postal code
if (AT_HOME.test(x)) for (const m of x.matchAll(/\b([a-z]{3,24})[\s,./()-]{0,6}turkey(?=\s*(?:$|[\n.)(/+]|tel|phone|www))/gi)) if (!known(m[1]) && /\b(?:sanayi|gida|cad|mah|sok|osb|bolgesi|tic|san|ltd|sti|no)\b|\b\d{5}\b|\+ ?90/i.test(x.slice(Math.max(x.lastIndexOf('\n', m.index) + 1, m.index - 90), m.index))) out.push([m.index, m.index + m[0].length]); // a town nobody listed, behind the words of a Turkish address
return out;
}
const TAIL = '(?:\\b(?:lbs?|oz|tbsp|tsp|pkgs?|mins?)\\.|\\([^()\\n]{0,60}\\)|(?!\\b(?:ingredients?|contains?)\\b)[^.!?\\n()\\[\\]])';
const LINE = '(^|[\\n.!?)\\]\u2022|])([ \\t*\u2022-]*(?:\\d[.)][ \\t]*)?)', SENTENCE = '(^|[.!?][)"\'*]?\\s|\\n[ \\t]*\\n)(\\s*[*\u2022-]*(?:\\d[.)][ \\t]*)?)';
const ASIDE = [
[LINE, `(?:just|simply) add\\b${TAIL}{0,70}`],
[LINE, `add (?:it |them |some |a little |a dash )?to (?:your |any |taste|soups?|stews?|sauces?|salads?|meats?|chicken|beef|rice|pasta|eggs)${TAIL}{0,90}`],
[LINE, `(?:what )?you(?:'ll| will)? need\\b${TAIL}{0,120}`],
[LINE, `(?:quick|easy|simple|sample) recipes?(?: ideas?)?\\b[!:?]?${TAIL}{0,120}`],
[LINE, `(?:use|mix|toss|combine|cook) (?:it |this )?with\\b${TAIL}{0,90}`],
[LINE, `(?:(?:recommended|not) for|recommended (?:on|with))\\b${TAIL}{0,90}`],
[LINE, `(?:keep|wash|separate|handle|avoid|safe handling|do not)\\b${TAIL}{0,50}\\braw (?:meats?|poultry|chicken|beef)\\b${TAIL}{0,70}`],
[LINE, `(?:shown|pictured|(?:picture|photo|image)(?: is| shows?)?)\\b${TAIL}{0,80}`],
[LINE, `(?:also (?:available|try)|look for (?:our|these|other|more|all)|try (?:all|any) (?:of )?(?:our|these|the)|(?:try|see|check out) our other|collect (?:them )?all)\\b[!:?]?${TAIL}{0,60}[!:?]?${TAIL}{0,90}`],
[LINE, `(?:diet(?:ary)? )?exchanges?(?: per serving)?[ \\t]*:${TAIL}{0,90}`],
[SENTENCE, `to (?:make|prepare|cook|serve) ${TAIL}{0,120}`],
[SENTENCE, `(?:free (?:from|of)|not made with|made without|(?:does|do) not contain|contains no(?! more| less|t))\\b${TAIL}{0,110}`],
[SENTENCE, `(?:brown|cook|grill|heat|season|stir|marinate|place|drain) (?:\\d|the|your|until|together|both sides)\\b${TAIL}{0,110}`],
].map(([begin, x]) => new RegExp(`${begin}(${x})`, 'gi'));
function asides(t) {
const x = t.replace(/[\u2018\u2019]/g, "'"), out = [], headed = /\bingredients?\b[ \t]*[:;.\n]/i.test(x);
for (const re of ASIDE) for (const m of x.matchAll(re)) {
const s = m.index + m[1].length + m[2].length, e = s + m[3].length;
const before = x.slice(0, s).trimEnd(), list = before.search(/\bingredients?\b[ \t]*[:;.\n]/i);
if (/,/.test(m[3]) ? !headed || (list >= 0 && !/[.!?]["')*]*$/.test(before)) : list >= 0 && /[,;:(\[&]$/.test(before)) continue; // with commas in it only before the list, or behind its full stop: a phone may read the next column into the list
if (/^\s*(?:[.!?\n)]|$|ingredients?\b|contains?\b)/i.test(x.slice(e, e + 40))) out.push([s, e]); // the whole sentence or nothing
}
for (const m of x.matchAll(/(?:^|[\n.!?,;:])(\s*(?:[a-z'-]+ ){1,2}not included\b)/gi)) out.push([m.index + m[0].length - m[1].length, m.index + m[0].length]);
for (const m of x.matchAll(/\b1[- .]\(?8(?:00|33|44|55|66|77|88)\)?[- .][a-z][a-z0-9-]{3,13}\b/gi)) out.push([m.index, m.index + m[0].length]); // 1-800-TURKEY
return out;
}
const BREAK = first => { const any = `(?:(?!\\b(?:${first})\\b)[^\\n])`; return `([ \\t]*\\n${any}{2,70}(?:\\n[ \\t]*)?|[ \\t]+(?=[a-z0-9])${any}{2,70}\\n[ \\t]*)`; }; // a line break and other words, but not the first half once more
const HALVES = [['vanilla(?: beans?)?|almonds?|lemons?|oranges?|(?:pepper|spear)?mint|anise|rum', '(?:beans? )?extracts?'], ['soya?', 'sauce'], ["confectioner'?s?'?|resinous", 'glaze']].map(([a, b]) => new RegExp(`\\b(?:${a})(?:([^,;()\\[\\]\\n]{2,90}?)|${BREAK(a)})\\b(?:${b})\\b`, 'gi'));
const JOINED = set('and with other pure natural organic artificial imitation bourbon madagascar mexican tahitian extra cold pressed fold double single strength alcohol free non gmo certified fair trade whole ground dried raw premium real flavor flavors flavored flavoring flavour flavours flavouring');
const strays = x => tokens(x, 0, x.length).filter(y => y.w.length > 2 && !FOOD.has(y.w) && !JOINED.has(y.w)).length, between = x => /\d/.test(x) || (strays(x) > 0 && !/[,;]/.test(x));
const torn = t => HALVES.some(re => [...t.matchAll(re)].some(m => (m[1] ? strays(m[1]) > 1 && !/[.:]/.test(m[1]) : between(m[2]))));
const PARTED = [`\\b(?:chocolate|cocoa|cacao)()${BREAK('chocolate|cocoa|cacao')}(liquors?)\\b`, `\\b((?:(?:red|white|rice|rose|cooking) )?(?:wine|sherry|champagne))${BREAK('wine|sherry|champagne')}()vinegars?\\b`, `\\b(bourbon)${BREAK('bourbon')}()vanilla\\b`].map(x => new RegExp(x, 'gi'));
const parted = t => PARTED.flatMap(re => [...t.matchAll(re)].filter(m => between(m[2])).map(m => (m[1] ? [m.index, m.index + m[1].length] : [m.index + m[0].length - m[3].length, m.index + m[0].length])));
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
const may = /^(?:may|might|could)/i.test(w), rest = t.slice(e, i), traces = /\btraces?\b/i.test(w + rest);
const list = /^[^a-z]*(?:one|any|some)\b[^.;]{0,16}\bof\b|\d ?%|\bor less\b|\bfollowing\b/i.test(rest) || tokens(rest, 0, rest.length).some(x => FOOD.has(x.w) && !HANDLED.test(x.w) && !STRICT[x.w]); // "may contain: artificial flavor, gelatin" goes on with the list
out.push({ from: s, s: e, e: i, say: !may ? 'factory' : !traces && (open || list) ? 'part' : 'may' });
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
front: { pork: 'Meat from a pig. The name says it, the list does not.', meat: 'Halal only when the animal was slaughtered the halal way. The name does not say so.', drink: 'A drink with alcohol. The name says it, the list does not.', taste: 'The name says it. The list only says flavor or seasoning, not what gives that taste.' },
kosher: 'Kosher gelatin can come from an animal that was not slaughtered the kosher way, and the label does not say which animal it is.', // a kosher mark answers another question than ours
koshers: 'Kosher and halal are not the same thing. The label does not say how the animal was slaughtered.',
dflavor: 'The label calls this a flavor. It does not say if alcohol is in it.', mflavor: 'The label calls this a flavor. It does not say if real meat is in it.',
cow: 'From a cow. Kosher gelatin can come from cows that were not slaughtered the kosher way.',
claim: 'The pack says halal, but the list names no halal source for this.' };
const TELL = {
carmine: w => `the ${w}, a red color made from insects`, shellac: w => (/^(?!.*(?:shel|resin|glaze)).*\blac\b/i.test(w) ? `the ${w}, which is made from the resin of an insect` : `the ${w}, a shiny coat made from the resin of an insect`), vanilla: w => `the ${w}, which is made with alcohol`,
extract: w => `the ${w}. Extracts like this are often made with alcohol`, dflavor: w => `the ${w}. The label does not say if alcohol is in it`, mflavor: w => `the ${w}. The label does not say if real meat is in it`,
cflavor: w => `the ${w}. The label does not say if real cheese is in it`, soy: w => `the ${w}. Brewing makes a little alcohol by itself`, soylist: () => 'the brewing. A brewed soy sauce makes a little alcohol by itself', brew: () => 'the brewing. These are the parts of a beer or a wine, and the label does not say if alcohol is in it', sea: w => `the ${w}. Muslims differ on shellfish`,
insect: w => `the ${w}. Scholars differ on insects`, free: w => `the ${w}. A trace of alcohol can stay in it`, alcohol: () => 'the alcohol that carries the flavor', trace: () => 'the alcohol. The label says there is only a little', barrel: w => `the ${w}. The barrel held alcohol before`,
kombucha: w => `the ${w}. It holds a little alcohol by nature`, marsh: w => `the ${w}. Most are made with gelatin, and the label does not say`, gummy: w => `the ${w}. Most are made with gelatin, and the label does not say`,
claim: w => `the halal mark. The list itself names no halal source for the ${w}`,
};
const NUMBERED = { 120: 'carmine', 441: 'gelatin', 542: 'bone phosphate', 904: 'shellac', 1101: 'enzymes', 1104: 'enzymes', 1510: 'alcohol' };
function label(h) { // the word as it can stand in a sentence
if (/^(?:(?:of|from|derived from) )?(?:an )?animals?(?:[- ](?:origin|sources?|derived|based))?$/i.test(h.text.trim())) return 'something from an animal';
if (/^(?:beefy|meaty)$/i.test(h.text.trim())) return `${h.text.trim().toLowerCase()} taste`;
if (/^bovine (?:origin|sources?)$/i.test(h.text.trim())) return 'something from a cow';
if (/^(?:beet ?(?:fat|tallow)|beefat|park )/i.test(h.text)) return `${h.text.toLowerCase().replace(/^beet ?/, 'beef ').replace(/^beefat/, 'beef fat').replace(/^park/, 'pork')} (printed as \u201c${h.text.toLowerCase()}\u201d)`;
if (h.kind === 'carmine' && /75470/.test(h.text)) return 'carmine (CI 75470)';
if (h.kind === 'shellac' && /^(?:c?o.*ct|conf).*gla(?:ze[sd]?|ce|ss|re)$/i.test(h.text)) return "confectioner's glaze"; // it is often misspelled
const of = (h.kind === 'vanilla' || h.kind === 'extract') && /\bextract(?:ive)?s? of\b.*?(vanilla|almond|lemon|orange|peppermint|mint|coffee|rum|maple|anise|hazelnut|cinnamon)/i.exec(h.text);
if (of) return `${of[1].toLowerCase()} extract`;
const no = /^(?:e|ins)[ -]?(\d{3,4})[a-i]?$/i.exec(h.text.trim());
if (no) return `E${no[1]}${NUMBERED[no[1]] ? ` (${NUMBERED[no[1]]})` : ''}`;
const x = h.text.replace(/\s+/g, ' ').trim(), own = x.replace(/\s*[(\[].*$/, '').toLowerCase().replace(/(?:^|[- ])(flavou?r)ed$/, ' $1').replace(/^((?!.*cheese).*[ -](?:style|type))$/, h.kind === 'cflavor' ? '$1 cheese' : '$1'), from = [PIG, /\b(?:beef|bovine|cows?|cattle)\b/i, /\bchicken\b/i, /\bfish\b/i].findIndex(r => r.test(x.slice(own.length)));
return from > -1 && !LAND.test(own) ? `${['pork', 'beef', 'chicken', 'fish'][from]} ${own}` : own;
}
const two = hs => { const w = [...new Set(hs.map(label))]; return w.filter(a => !w.some(b => b !== a && b.includes(a) && w.indexOf(b) < w.indexOf(a))).slice(0, 2).join(' and '); };
const FIRST = { pork: 0, drink: 1, alcohol: 1, blood: 1, rennet: 1, gelatin: 2, meat: 2, enzymes: 3, cheese: 4, lipo: 4, dough: 5 };
const place = h => (PIG.test(h.text) ? 0 : h.kind in FIRST ? FIRST[h.kind] : 2), strongest = hits => [...hits].sort((a, b) => place(a) - place(b) || a.s - b.s);
function sentence(top, hits) {
const kinds = [...new Set(hits.map(h => h.kind))], of = k => hits.filter(h => h.kind === k);
if (top === H) {
const drink = hits.filter(h => h.kind === 'drink' || h.kind === 'alcohol'), rest = hits.filter(h => !drink.includes(h));
if (!place(hits[0]) || hits[0].kind === 'blood') return `It lists ${two(hits)}.`;
if (drink.length) return rest.length ? `It lists ${two(hits)}.` : `It lists ${two(drink)} as an ingredient.`;
return `It lists ${two(rest)} and names no halal source.`;
}
if (top === M) {
const e = [...of('enzymes'), ...of('dough')], w = e.length && /rennet/i.test(e[0].text) ? 'rennet' : e.length && !/enzyme/i.test(e[0].text) ? label(e[0]) : 'enzymes';
if (of('enzymes').length) return `The cheese has ${w} with no source named.`;
if (of('cheese').length || of('lipo').length) return `It lists ${two([...of('cheese'), ...of('lipo')])} and does not name the source of its enzymes.`;
return `It lists ${w} with no source named.`;
}
if (kinds.length === 1) return `It depends on ${TELL[kinds[0]] ? TELL[kinds[0]](two(hits)) : `the ${two(hits)}. The label does not say what it is made from`}.`;
const firsts = kinds.slice(0, 2).map(k => hits.find(h => h.kind === k));
return `It depends on the ${firsts.map(h => (h.kind === 'claim' ? 'halal mark' : label(h))).join(' and the ')}.`;
}
const PIGGY = 'pork|bacon|hams?|prosciutto|salamis?|pepperoni|chorizo|bratwursts?|brats|kielbasa|carnitas|spare ?ribs|pancetta|mortadella|capicola|capocollo|andouille|soppressata|jamon|tocino';
const BEASTS = 'beef|chicken|turkey|sausages?|hot ?dogs?|franks|frankfurters?|wieners?|weiners?|lamb|veal|duck|jerky|brisket|bologna|pastrami|sirloin|rib ?eye|tenderloins?|meat ?balls?|meat ?loaf|venison|bison|steaks?|meats?|mutton|drumsticks|gyros?|goat meat|short ribs|baby back ribs|wingettes|chuck roast|pot roast|roast beef|cold cuts|liverwurst|pollo|carne asada|salchichas?';
const FRONT = new RegExp(`\\b(${PIGGY})\\b|\\b(${BEASTS})\\b|\\b(gelatin)\\b|\\b(mirin|cooking wines?|rice wines?|sake|beers?|lagers?|wines?)(?=\\s*(?:$|\\d))|\\b((?:hard|spiked) (?:(?:apple|pear|peach|sweet|iced?|black|green|cranberry|cherry|berry|orange|ginger|mango|citrus|lime|lemon|craft|dry) ){0,2}(?:ciders?|seltzers?|lemonades?|limeades?|teas?|sodas?|kombuchas?))\\b(?!\\s+(?:[a-z]+ )?(?:battered|glazed|braised|infused|soaked|cured|caramel|donuts?|doughnuts?|cheese|mustard|vinegar|sauce|glaze|breads?|cakes?|cand(?:y|ies)|gumm(?:y|ies)|jelly|jam|chips|flavou?r\\w*|mix|marinade|dressing|caramels?|brats?|sausages?)\\b)`, 'gi');
const OTHER_BEAST = new RegExp(`\\b(?:beef|turkey|chicken|duck|lamb|veal|bison|venison|buffalo|elk|goat|ostrich)(?: (?:un)?(?:cured|smoked|cooked))? (?:${PIGGY})\\b`, 'i'); // turkey bacon is no pork
const PLANTS = /\b(?:vegan|vegetarians?|veggies?|veg[ei]?|chik'?n|(?:from|made of|made with|of) (?:plants|vegetables)|vegetable (?:protein|based)|meat ?less|meat[- ]?free|(?:chicken|beef|turkey|fish|pork|bacon|ham|sausage|gelatine?)[- ]?(?:less|free)|plants?|plant[- ]based|soy|soya|tofu|tempeh|seitan|imitation|artificial|analogs?|analogues?|substitutes?|alternatives?|replacements?|mushrooms?|portobello|cauliflower|eggplant|beans?|lentils?|chickpeas?|falafel|jackfruit|no[- ](?:chicken|beef|meat|pork)|not[- ](?:chicken|beef|a)|without|fake|mock|faux|beyond|impossible|gardein|tofurky|morningstar|lightlife|field roast|quorn|loma linda|worthington|yves|incogmeato|upton'?s|no evil)\b/i;
const NOT_THAT = /\b(?:tuna|(?:white)?fish|salmon|mackerel|sardines?|herring|anchov(?:y|ies)|swordfish|halibut|mahi|cod|pollock|tilapia|trout|whiting|shark|ahi|seafood|shrimps?|prawns?|craw ?fish|crayfish|mussels?|oysters?|whelks?|clams?|scallops?|squid|calamari|octopus|conch|abalone|langostinos?|escargots?|crab ?meat|(?:sunflower|coconut|nut|walnut|pecan|almond|melon|pumpkin|crab|lobster)(?: seed)? meats?|goat (?:cheese|milk|yogurt|butter|kefir)|non[- ]?alcoholic|alcohol[- ]?(?:free|removed)|de-?alcoholi[sz]ed|root|ginger|birch|butter ?beer|vinegar|vin[ae]i?grette|vinegarette|yeast|nutritional)\b|(?:fruit|coconut|mango|banana|pineapple|apple|beet|carrot|kale|papaya|date|pear|peach)[a-z &-]* jerky|\b(?:fig|date|chocolate|cocoa|cookie|biscuit) salami|\b(?:apricots?|figs?|hazelnuts?|raisins?|sultanas?|pistachios?|chestnuts?|bulgu?r|tahini|bay leaves|oregano)\b.*\bturkey\s*$/i; // the last one is the country
const BRANDS = /\b(?:turkey (?:hill|creek|figs?|apricots?)|chicken of the (?:sea|woods)|western beef|beef ?steak tomato(?:es)?|duck commander|steak ?house|road ?house|smoke ?house|steak '?n'? shake|wine country|beer nuts|cold duck|meat (?:lovers?|district)|steak(?:house)?(?:[- ]cut)? (?:french )?(?:fries|fry|tomato(?:es)?)|frank'?s?(?: red ?hot)|chicken soup for the soul|(?:shake|coat) (?:'?n'?|and|&) bake)\b/gi;
const TASTY = /\b(?:chips|crisps|popcorn|crackers?|pretzels?|puffs|curls|nuts|peanuts?|almonds?|cashews?|pecans?|walnuts?|pistachios?|seeds|grits|oatmeal|fries|hash ?browns|potato skins|onion rings|snack mix|trail mix|bread|cookies|cand(?:y|ies)|lollipops?|chocolates?|ice cream|gelato|sorbet|yogurt|tea|soda|syrup|sugar|jelly|jam|butter|salsa|hummus|pickles?|relish|soup|broth|bouillon|bases?|stock|ramen|noodles?|chowder|consomm[e\u00e9])\b/i; // here the meat word is a taste, or what is missing in the list
const HELPS = '(?:eggs?|sauces?|seasonings?|seasons?|spices?|rubs?|mix(?:es)?|marinades?|gravy|glazes?|breading|breader|batter|coating|buns?|rolls?|relish|mustard|ketchup|kits?|helper|dressing|dip|tenderi[sz]er|brine|cure|salt|powder|stuffing|crumbs?|crust|starter|stater|topping|macaroni|pasta|dinner mix|shells?|fry|bags?|paste|blend|magic|fryer?|grinder|sazon|sazonador|adobo|salsa)';
const HELPED = new RegExp(`^[ -]*(?:(?:cut|sized?)\\b|(?:(?!(?:in|with|w|on)\\b)[a-z'&-]+ ){0,5}?${HELPS}\\b)`, 'i'), HELPFIRST = new RegExp(`\\b${HELPS}(?: (?:for|on|to|with|para|de)\\b|$)|^(?:breading|seasonings?|marinade|rub|sauce|gravy|batter|coating|glaze)\\b`, 'i');
const FLAVORED = /^[ -]*(?:[a-z]+ )?(?:(?:artificially |naturally )?flavou?r\w*|style)\b/i, CURED = /^[ -]*(?:cure|cur(?:e|ing) (?:mix|salt)|brine|buns?|rolls?|bags?|fryer?)\b/i;
const ITSELF = /\b(?:hams?|bacon|salamis?|pepperoni|prosciutto|chorizo|sausages?|hot ?dogs?|franks|frankfurters?|wieners?|weiners?|jerky|bratwursts?|brats|kielbasa|bologna|pastrami|meat ?balls?|meat ?loaf|carnitas|pancetta|mortadella|capicola|capocollo|andouille|soppressata|cold cuts|liverwurst|loins?|tenderloins?|sirloin|filets?|fillets?|chops?|breasts?|roast|ribs|back ?ribs|wings?|wingettes|thighs?|legs?|drumsticks?|patt(?:y|ies)|nuggets?|tenders?|strips?|slices?|sliced|diced|ground|cooked|smoked|boneless|skinless|bone[- ]in|fresh|raw|uncooked|seasoned|marinated|breaded|cured|uncured|deli|links?|pieces?|portions?|chunks?|cutlets?|medallions|shoulder|butt|belly|brisket|fritters?|dippers?|bites|shaved|shredded|pulled|carved|rotisserie|grilled|stuffed|wrapped|kabobs?)\b/i;
function front(title) { // what the front says the food is: { word, kind, halal, itself, taste }, or null when it is a sauce for it or made of plants
const x = String(title || '').normalize('NFD').replace(/[\u0300-\u036f\u00ae\u2122]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/["\u201c\u201d]/g, '').replace(BRANDS, ' ').replace(/\s+/g, ' ').trim();
if (!x || PLANTS.test(x) || NOT_THAT.test(x) || /\b(?:hot ?dog|burger|hamburger|bratwurst|brat|sausage|slider)s?\b.*\b(?:buns?|rolls?)\b|\bgyros? (?:breads?|pitas?|flat ?breads?)\b/i.test(x)) return null;
let helped = false, found = null, doubt = false, before = '';
const taste = TASTY.test(x);
for (const p of x.replace(/ - n - /gi, ' n ').split(/[,;|()\u2022/]| - | \u2013 /).map(y => y.trim()).filter(Boolean)) {
if (before.toLowerCase().includes(p.toLowerCase())) continue; // the lists often say the flavor twice
before += ` ${p}`;
const all = [...p.matchAll(FRONT)], m = all[all.length - 1];
if (!m) { if (HELPFIRST.test(p)) helped = doubt = true; continue; }
const behind = p.slice(m.index + m[0].length), k = all.find(y => y[1]) || all[0], pig = !!k[1] && !OTHER_BEAST.test(p), flavored = FLAVORED.test(behind);
if (!flavored && (helped || HELPED.test(behind) || HELPFIRST.test(p.slice(0, m.index).trim()))) {
if (!found && /bacon/i.test(k[0]) && !CURED.test(behind)) found = { word: 'bacon', kind: 'pork', halal: says(x), itself: false, taste: true }; // bacon ranch dressing tastes of bacon, chicken seasoning is for chicken
helped = doubt = true; continue;
}
if ((m[4] || m[5]) && /\b(?:for|with|add|and|or|&)\s*$|\b(?:for|with|add)\b/i.test(p.slice(0, m.index))) continue;
if (/\b(?:seasonings?|seasoning (?:mix|blend)|spice (?:mix|blend)|recipe mix|marinade|rub)$/i.test(p)) doubt = true; // "roast chicken with herbs seasoning" can be either
if (!found) found = { word: (k[1] && !pig ? OTHER_BEAST.exec(p)[0] : k[0]).toLowerCase(), kind: k[1] ? (pig ? 'pork' : 'meat') : k[2] ? 'meat' : k[3] ? 'gelatin' : 'drink', halal: says(x), hard: !!k[5], itself: !!(k[4] || k[5]) || (!flavored && ITSELF.test(p)), taste: taste || flavored };
}
if (found) found.itself = found.itself && !doubt && !found.taste;
return found;
}
const BODY = /\b(?:kale|spinach|coconuts?|mango(?:e?s)?|bananas?|pineapples?|apples?|beets?|potato(?:es)?|noodles?|pasta|macaroni|spaghetti|orzo|quinoa|rice|oats|beans?|lentils?|chick ?peas|garbanzos?|peas|peanuts?|almonds?|cashews?|pecans?|walnuts?|pistachios?|hazelnuts?|(?:sunflower|hemp|pumpkin|chia) seeds?|soybeans?|tofu|tempeh|seitan|mushrooms?|eggplants?|jackfruit|squash|carrots?|carrot puree|cauliflower|broccoli|zucchini|celery|cabbage|tomatoes|cucumbers?|olives?|peppers|popcorn|grits|hominy|gluten|mycoprotein|textured [a-z ]*protein|(?:pea|faba|mung bean) protein|soy protein concentrate|fruits?|dates|raisins|figs|cranberries|tortillas?|bread|biscuits?|dumplings?|eggs|duck eggs|cheese|cheddar|butter|apricots?|grape leaves|bread ?crumbs?)(?: products?)?$/i;
const PLANT_BODY = /\b(?:textured [a-z ]*(?:protein|flour|gluten)|(?:vital )?wheat (?:gluten|protein)|soy flour|(?:pea|faba|mung bean) protein(?: isolate| concentrate)?|mycoprotein|tofu|tempeh|jackfruit)$/i;
const SWIMS = /\b(?:salmon|tuna|(?:white)?fish|cod|mackerel|trout|herring|whiting|pollock|tilapia|haddock|sardines?)\b/i, GELS = /\b(?:carrageenan|agar(?:[- ]agar)?|pectin|konjac|gellan|locust bean|carob|seaweed)\b/i;
const FINISHED = /^\W*(?:beef |bean )?chili\W*$|\b(?:cand(?:y|ies)|gumm(?:y|ies|i)|cookies?|cakes?|cupcakes?|brownies?|donuts?|doughnuts?|muffins?|pies?|pastr(?:y|ies)|snacks?|snax|seasonings?|sauces?|soups?|stews?|pizzas?|sandwich(?:es)?|wraps?|burritos?|dressings?|dips?|salads?|meals?|dinners?|entrees?|kits?|bars?|mix(?:es)?|filling|marinades?|coating|glaze|frosting|icing|topping|ice cream|sorbet|sherbet|products?|foods?|ingredients?|blend|base|crust|dough|bites?|treats?|assorted|variety|flavou?rs?|flavou?ring|toffee|fudge|truffles?|pudding|gravy|taco|stuffing|trays?|platters?|package|label|supplements?)\b/i;
const OTHER = /[\u0370-\u1cff]{2}|[\u3040-\ud7af\uf900-\ufaff]|[\ufb50-\ufdff\ufe70-\ufefc]{2}/;
const PRODUCT = /^(?:biscoff|butterfinger|cadbury|cheetos|chex|doritos|gardein|heath|kashi|kisses|milano|mission|monster|nestl[e\u00e9]?|nutella|orgain|oreos?|owyn|prime|ritz|skittles|snickers|starbucks|starburst|sunchips|swedish|tabasco|twix|twizzlers|vega|whoppers)$/;
const SOLO = set('oil bean rice almond honey salt water juice flour sugar semolina walnut seed oat pea corn pecan apple tea syrup raisin broccoli spinach carrot potato strawberry egg peanut blueberry nut vinegar date quinoa cashew cauliflower sprout wheat salmon lentil mango mangoe squash pineapple popcorn coconut lettuce mushroom leaf leave white pumpkin concentrate pepper green raspberry kale cherry coffee starch tomato onion floret pulp kernel okra nectar bicarbonate garlic tilapia pistachio snapper soybean soy butter hazelnut flaxseed flax arugula berry apricot fig mahi barley blackberry grouper flake asparagus celery beet orange zucchini tuna cocoa watermelon seaweed cinnamon edamame agave cod pod banana cranberry prune root flounder molasses cassava peach paprika bran grape peppercorn spice pear romaine swordfish trout farro chile chili buckwheat turmeric haddock halibut chickpea garbanzo aril pollock couscous chestnut nib cornstarch cabbage cantaloupe oregano pepita avocado basil peppermint spearmint mint millet ginger mate chamomile rosemary whiting cilantro parsley glutamate catfish swai sesame cornmeal teff perch olive xylitol thyme cacao amaranth smelt cumin grit spelt grapefruit tapioca yeast erythritol pinenut lime jackfruit clover coriander silicoaluminate filbert mackerel mulberry lemon goldenberry bass sorghum anise germ nutmeg shallot matcha rhubarb lecithin allulose chive cactus cardamom chia groat chard freekeh seabass melon maltodextrin currant caraway plum gluten croaker sole radish carrageenan rockfish allspice wakame dal clove husk honeydew tangerine cucumber pignolia lemongrass pollen maca turnip spirulina chlorella sage papaya mandarin microgreen marjoram mustard sugarcane oatmeal nori kalamata sardine walleye capelin bulgur dulse watercress dextrose fructose kelp kiwi kiwifruit jicama jalapeno eggplant rabe escarole kohlrabi inulin leek yuca galangal glucose cayenne chipotle barramundi herring stevia triticale yam hominy pasta spaghetti macaroni guava lucuma caper anchovy rutabaga beetroot dasheen tarragon fennel scallion jaggery wasabi mullet pangasius tahini hempseed hemp mesquite saffron sorrel licorice pomegranate nectarine tangelo clementine artichoke hibiscus rooibo gum milk cream buttermilk chloride carbonate dioxide phosphate benzoate sorbate fish shrimp saba farina masa tofu tempeh bulghur kasha kamut durum psyllium collard acai burdock elderberry arrowroot passion tamarind tamarindo lavender hispanica shortening rose plantain moringa tigernut herb rye reishi chaga ashwagandha longan gram aniseed sucrose linden sap dill alfalfa wheatgrass amla bonito carob macadamia dragon palm sunflower amberjack wahoo hogfish kalette porcini bamboo tomatillo chanterelle shiitake crimini sassafra epazote brazil honeycomb trehalose kaniwa lily cassia corvina kingfish whitefish horseradish boysenberry isomalt acerola einkorn lupin calamansi annatto camu linaza radicchio endive frisee');
const solo = w => NUMBER.test(w) || SOLO.has(w) || SOLO.has(w.replace(/s$/, '')) || SOLO.has(w.replace(/es$/, '')) || SOLO.has(w.replace(/ies$/, 'y'));
const MADE = /\b(?:breads?|rolls?|buns?|bagels?|noodles?|ramen|crackers?|(?:chips|crisps|puffs?|curls?|chews?|pops|lollipops?|mints|wafers?|waffles?|pancakes?|tortillas?|pretzels?)|chocolate chip|chewing gum|sodas?|cola|coke|(?:root|ginger) (?:beer|ale)|beverages?|drinks?|lemonade|ranch|sprinkles|cereals?|granola|formula|barbecue|bbq|chocolates?|yogh?urts?|shakes?|smoothies?|creamers?|spreads?|hummus|salsa|jerky|nuggets?|tenders?|fries|patt(?:y|ies)|ravioli|lasagna|tarts|strudels?|croissants?|pitas?|naan|cups?|bowls?|skillet|casserole|rings?|sticks?|minis?|size|pack|original|classic|flamin|flavou?red|jelly ?beans?|baked beans|corn ?flakes|sour cream|tzatziki|loa(?:f|ves)|baguettes?|squares?|clusters?|medley|fritters?|biscuits?|scones?|brittle|ades?|punch|cocktail|tzatziki|pesto|guacamole|relish|kombucha|elixir|latte|frappe|frappuccino|energy|kids|toddler|infant|baby food|protein (?:powder|water)|toast|gumbo|fried rice|kimchi|sushi|decorettes)\b|^\W*(?:vitamins?|protein|supplements?)\W*$/i;
const HOUSE = /\b(?:great value|our family|best choice|good (?:&|and) gather|favorite day|market pantry|marketside|member'?s mark|kirkland|simple truth|private selection|signature (?:select|farms|cafe)|food club|clover valley|essential everyday|7[- ]?select|sam'?s choice|whole foods|trader joe|nature'?s (?:promise|own|path|harvest|basket)|wellsley farms|first street|big y|giant eagle|stop & shop|harris teeter|food lion|winco|raley'?s|sunnyside|lunch buddies|gold emblem|good sense|happy belly|amazon|open nature|o organics|central market|h-e-b|hill country|market basket|red apple market|vidalia brands|paradise valley|country fresh|black forest|top care|price first|fresh (?:&|and) easy|pop-?tarts?|special k|rice krispies)\b/i; // names of brands that are made of words a list has too
const LISTY = /\b(?:sugar|salt|water|oils?|flour|starch|cornstarch|syrup|dextrose|maltodextrin|glucose|fructose|sucralose|lecithin|acid|gums?|pectin|powder|extract|sodium|potassium|calcium|niacin|iron|thiamine?|riboflavin|folic|yeast|(?:di|mono|tri)?glycerides|sorbate|benzoate|(?:pyro|poly)?phosphates?|bicarbonate|citrate|emulsifiers?|stabili[sz]ers?|preservatives?|antioxidants?|colou?rs?|colou?rings?|flavou?rs?|flavou?rings?|spices|vinegar|concentrate|puree|whey|cocoa|cultures?|enzymes?|carbon dioxide|taurine|caffeine|sweeteners?|e ?\d{3,4}[a-z]?|(?:red|yellow|blue) (?:no\. ?)?\d+)\b/i, TYPICAL = new RegExp(LISTY.source, 'gi');
const SPOKEN = /^\W*(?:is|are|can|could|does|do|did|what|whats|which|why|who|how|where|when|should|tell|please|hi|hello|hey|i|my|we|you|it|this|that|these|those|the)\b|\b(?:made with|contains) real\b|\b(?:i (?:am|love|like|want|need|eat|ate|think|have|bought|can)|i'?m|my|me|you|he|she|they|ones|love|likes?|want|eat|tastes)\b|\?\s*$/i;
const CLAIMS = /\b(?:no|non|not|zero|low|less|reduced|without|free (?:of|from)|never)\b[- ]+(?:added |artificial |any )?[a-z]+|\b[a-z]+[- ]free\b|\b(?:(?:natural|artificial|other|and|&) )+(?:[a-z]+ ){0,2}flavou?r(?:s|ings?)?\b|\bingredients? (?:may vary|in excess)[^.;]*|\b(?:corn|oat|almond|flax(?: ?seed)?|lin ?seed|chia|hemp|nut|pecan|walnut|hazelnut|pistachio|peanut|matzoh?|rice|bean|buckwheat|sunflower|coconut) meal\b|\bfood (?:starch|grade|colou?r(?:ing)?)\b|\b(?:probiotic )?blend of\b|\b(?:celery|carrot|cinnamon|cucumber) sticks?\b|\bpie spice\b/gi;
const FACTS = /\b\d[\d.]* ?(?:g|mg|mcg)\b(?: of)?(?: [a-z]+){0,2}|\b(?:\d+ )?calories\b/gi; // "20g protein, 180 calories"
function shaped(lists, t, full, told) {
if (lists.some(z => z.kind === 'list' || /^\W*(?:contents|composition|components|contains|made (?:with|from|of))\s*:/i.test(t.slice(z.s, z.e)))) return true;
const main = lists.map(z => t.slice(z.s, z.e)).join(' , ').replace(FACTS, ' '), seps = (main.match(/[,;]/g) || []).length - lists.length + 1;
const items = lists.flatMap(z => z.tree.top.kids).filter(n => /[a-z]{2}|\be ?\d{3}/i.test(n.name.replace(FACTS, ' ')) && !told(n.s)), words = x => tokens(x, 0, x.length).filter(y => y.w.length > 2 && !/^\d/.test(y.w)).map(y => y.w);
const typical = new Set((main.toLowerCase().match(TYPICAL) || []).map(x => x.replace(/s$/, ''))).size, bare = n => n.name.replace(CLAIMS, ' ');
const heads = new Set(items.map(n => n.head).filter(Boolean)), made = n => !n.kids.length && !heads.has(n) && (FINISHED.test(bare(n)) || MADE.test(bare(n))), plain = items.filter(n => n.kids.length || (!made(n) && words(bare(n)).some(solo)) || LISTY.test(n.name)).length;
if (!full) return seps > 1 && (typical > 2 ? items.filter(made).length * 2 <= items.length : typical > 1 ? plain * 2 >= items.length : typical > 0 && plain * 4 >= items.length * 3);
const clear = () => !items.some(n => made(n) || (!n.kids.length && PRODUCT.test((words(n.name)[0] || '')))) && !HOUSE.test(main) && items.every(n => n.kids.length || words(bare(n)).every(w => known(w) || (w.length > 6 && CHEMICAL.test(w))));
if (items.some(n => closed(n) && n.kids.length > 1)) return true; // only a list says what is in a part of it
if (seps > 1) return typical > 0 ? typical > 1 || plain * 3 >= items.length : plain > 0 && clear();
const rest = t.replace(CLAIMS, ' ');
return !SPOKEN.test(main) && !HOUSE.test(t) && !(seps < 1 && (MADE.test(rest) || FINISHED.test(rest))) && items.some(n => n.kids.length || (!made(n) && words(bare(n)).some(solo))) && ((typical > 0 && seps > 0) || clear());
}
return function autoAnswer(text, name = '', { whole: full = false } = {}) {
const { t, at } = read(String(text ?? ''));
const none = (why, line, count = 0) => ({ answer: null, line: SAY[line || why], deciders: [], none: why, count });
const far = (t.match(/[\u0370-\u1cff\u3040-\ud7af]/g) || []).length, latin = (t.match(/[a-z]/gi) || []).length;
if ((latin < 2 || !/[a-z]{2}/i.test(t)) && !(full && tokens(t, 0, t.length).some(x => NUMBER.test(x.w)))) return none(far > 3 ? 'language' : 'empty');
const zones = places(t);
if (full && !zones.some(z => z.list)) for (const z of zones) if (z.kind === 'free' && !z.far && !strange(t, z.s, z.e)) z.list = true;
const lists = zones.filter(z => z.list);
if (!lists.length) {
if (zones.some(z => z.far || strange(t, z.s, z.e)) || (far > 7 && far * 2 > latin)) return none('language');
return parse(t, 0, t.length).all.filter(n => /[a-z]{2}/i.test(n.name)).length > 3 ? none('cut', 'blur') : none('empty', latin > 3 ? 'lost' : '');
}
const notes = remarks(t), skip = [], nodes = [];
const loose = t.replace(/([a-z])-(?=[a-z])/gi, '$1 '), split = (s, e) => /[a-z]-[a-z]/i.test(t.slice(s, e)); // "soy-sauce" is soy sauce
SAFE.forEach(re => { each(re, t, (s, e) => skip.push([s, e])); if (loose !== t) each(re, loose, (s, e) => { if (split(s, e)) skip.push([s, e]); }); });
each(SEAMEAT, t, (s, e, w) => skip.push([s + w.toLowerCase().lastIndexOf('meat'), e]));
const halves = parted(t);
skip.push(...address(t), ...asides(t), ...halves);
const talk = []; // "Contains: milk, soy."
each(ALLERGY, t, (s, e) => talk.push([s, e]));
for (const z of zones) { z.tree = parse(t, z.s, z.e); for (const n of z.tree.all) { n.zone = z; nodes.push(n); } }
const told = s => talk.some(x => s >= x[0] && s < x[1]) || notes.some(x => s >= x.from && s < x.e); // allergens and warnings alone are no list
if (lists.every(z => z.tree.all.every(n => told(n.s)))) return none('empty', 'lost');
const leaf = i => { let n = null; for (const x of nodes) if (x.s <= i && i < x.e) n = x; return n; };
const said = s => (notes.filter(x => s >= x.s && s < x.e).pop() || { say: '' }).say;
const lone = w => { const f = findWords(w)[0]; return f && !f.factory && f.line ? f.line : 'The label does not say more about this.'; }; // words.js takes everything behind "sesame oil" for a note about the factory
let hits = [];
const add = (s, e, kind, why, more) => { const m = /^(?:&|and|or)\s+/i.exec(t.slice(s, e)); if (m) s += m[0].length; if (!skip.some(x => s >= x[0] && e <= x[1])) hits.push({ s, e, kind, why, text: t.slice(s, e), n: leaf(s), ...more }); };
for (const f of findWords(t)) if (KIND[f.id]) add(f.s, f.e, KIND[f.id], f.factory ? lone(t.slice(f.s, f.e)) : f.line, { id: f.id, note: said(f.s) });
for (const o of OWN) {
each(o.re, t, (s, e, w) => {
if ((o.before && o.before.test(t.slice(Math.max(0, s - 30), s))) || (o.behind && o.behind.test(t.slice(e, e + 24)))) return;
if (o.kind === 'trace') hits = hits.filter(h => !(h.kind === 'alcohol' && h.s >= s && h.e <= e));
add(s, e, o.kind, o.why, { note: said(s) });
if (o.kind === 'barrel') skip.push([s, e]);
});
}
if (loose !== t) {
const more = findWords(loose).filter(f => KIND[f.id] && split(f.s, f.e)).map(f => [f.s, f.e, KIND[f.id], f.line]);
for (const o of OWN) each(o.re, loose, (s, e) => { if (split(s, e) && !(o.before && o.before.test(loose.slice(Math.max(0, s - 30), s))) && !(o.behind && o.behind.test(loose.slice(e, e + 24)))) more.push([s, e, o.kind, o.why]); });
for (const [s, e, kind, why] of more) if (!hits.some(h => h.s < e && h.e > s)) add(s, e, kind, why, { note: said(s) });
}
for (const n of nodes) { // an ingredient that is nothing but this word
const parted = n.kids.length || nodes.some(x => x.head === n), garden = n.up && /\b(?:artichokes?|palm|romaine|lettuce|celery|cabbage|broccoli|hemp)\b/i.test(n.up.name); // the hearts of an artichoke
for (const o of ALONE) if (parted ? o.pours : !garden) { const m = o.re.exec(t.slice(n.s, n.open ?? n.e)); if (m) { const s = n.s + m[0].toLowerCase().lastIndexOf(m[1].toLowerCase()); add(s, s + m[1].length, o.kind, o.why, { note: said(s) }); } }
}
hits = hits.filter(h => h.kind === 'barrel' || !skip.some(x => h.s >= x[0] && h.e <= x[1]));
for (const x of loose === t ? [t] : [t, loose]) each(CHEESE, x, (s, e) => {
if (x !== t && (!split(s, e) || hits.some(h => h.s < e && h.e > s))) return;
const before = x.slice(Math.max(0, s - 24), s), behind = x.slice(e, e + 24);
if (NO_CHEESE_BEHIND.test(behind) || NOT_CHEESE.test(before) || said(s)) return;
const taste = TASTE.exec(behind);
if (!taste || !/imitation/i.test(t.slice(s, e))) add(s, taste ? e + taste[0].length : e, taste ? 'cflavor' : 'cheese', taste ? WHY.cflavor : WHY.cheese, { note: '' });
});
each(rx('(?:(?:mini|miniature|dried|dehydrated|freeze[- ]dried|toasted|colored) )*(?:marsh ?mallows?|marshmellows?)(?: bits| pieces)?'), t, (s, e) => {
const n = leaf(s);
if (!/^\s*(?:root|creme|cream|fluff|flavou?r\w*|extract|leaf)\b/i.test(t.slice(e, e + 16)) && !NOT_CHEESE.test(t.slice(Math.max(0, s - 24), s)) && !/gelatine?[- ]free\s*$/i.test(t.slice(Math.max(0, s - 24), s)) && !said(s) && !(n && (n.kids.length || n.head))) add(s, e, 'marsh', WHY.marsh);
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
let claim = says(String(name || ''));
each(rx('halal|zabihah?|dhabihah?'), t, (s, e) => {
const n = leaf(s);
if (UNHALAL.test(t.slice(Math.max(0, s - 30), e))) return;
if (!n || !n.zone.list || !(hits.some(h => h.n === n || (n.up && h.n === n.up)) || n.kids.length || n.head)) claim = true;
});
const fine = MADE_FINE.test(t), blessed = [], warned = [], beyond = [];
const turn = (h, kind, why) => { h.kind = kind; h.why = why; return D; };
function judge(h) {
const n = h.n, z = n && n.zone, k = h.kind, before = t.slice(Math.max(0, h.s - 60), h.s), inner = n ? n.kids.map(x => x.name).join(', ') : '';
if (!z) return '';
if (z.far) { if (BASE[k] !== H || /\b(?:sans|sin|ohne|senza|sem|zonder|uten|utan|aucune?|no contiene)\s+(?:[a-z]+\s+){0,2}$/i.test(before)) return ''; }
else if (!z.list && (z.kind === 'cook' || z.kind === 'shop' || /^turkey$/i.test(h.text) || /[a-z]/i.test(n.name.toLowerCase().replace(h.text.toLowerCase().replace(/\s+/g, ' '), '')))) { beyond.push(h.s); return ''; } // beside the list a word counts only when it stands alone
if ((h.note === 'factory' || h.note === 'may') && k !== 'shellac' && k !== 'carmine') { if (k === 'pork' || (h.note === 'may' && BASE[k] === H)) warned.push(h); return ''; } // a warning about traces is no ingredient: it is told, it decides nothing
h.note = '';
if (k === 'halal') {
if (UNHALAL.test(before.slice(-12) + h.text)) { h.kind = 'meat'; h.why = SLAUGHTER; return H; }
blessed.push(h); return '';
}
if ((k === 'meat' || k === 'pork' || k === 'mflavor') && MEATFREE.test(name) && !/\bnon[- ]?veg/i.test(name)) { // the pack says vegan, and the parts of its "chicken" are named
const parts = `${inner}, ${nodes.filter(x => x.head === n).map(x => `${x.name} ${x.kids.map(y => y.name).join(' ')}`).join(', ')}`;
if ((PLANT_PART.test(parts) && !LAND.test(parts) && !/phosphate|nitrite/i.test(parts)) || /\b(?:type|style)$/i.test(n.name.trim())) return '';
}
const only = () => { const x = TASTES.exec(t.slice(h.e, h.e + 50)); if (x) { h.e += x[0].length; h.text = t.slice(h.s, h.e); turn(h, 'mflavor', WHY.mflavor); } return x; };
if (k === 'pork' && only()) return D;
if ((k === 'cflavor' || k === 'mflavor') && /^[^,;()[\]]{0,30}[([]\s*(?:from )?(?:100% )?(?:vegan|vegetarian|plant[- ]based|dairy[- ]free|meat[- ]free)(?: sources?)?\s*[)\]]/i.test(t.slice(h.e, h.e + 70))) return ''; // "cheddar flavor (vegan sources)"
if (k === 'cflavor' && n.kids.length > 1 && !DAIRY.test(inner) && (INSTEAD.test(t.slice(h.e, h.e + 34)) || /(?:style|type)$/i.test(h.text))) return ''; // the parts are named, and none is from milk
if (k === 'gelatin') {
const from = /(?:beef|bovine|pork|porcine|pig|swine|cow|cattle|chicken|poultry)\s+$/i.exec(before); // "beef gelatin (kosher)": the animal in front belongs to it
if (from) { h.s -= from[0].length; h.text = t.slice(h.s, h.e); }
const all = `${h.text} ${n.name} ${inner}`;
if (FISH.test(all) && !LAND.test(all)) return '';
if (PIG.test(h.text) || PIG.test(inner)) { h.kind = 'pork'; if (PIG.test(h.text)) h.why = 'From a pig.'; return H; }
if (/\bkosher\b/i.test(all) || /^\W{1,3}(?:certified )?kosher\b/i.test(t.slice(h.e, h.e + 24))) h.why = !/gelatin/i.test(h.text) ? WHY.koshers : /\b(?:beef|bovine|cows?|cattle)\b/i.test(all) ? WHY.cow : WHY.kosher;
}
if (k === 'gelatin' || k === 'meat') {
if (/^turkey$/i.test(h.text) && n.up && /\b(?:figs?|apricots?|hazelnuts?|raisins?|sultanas?|pistachios?|olives?|imported|origin)\b/i.test(n.up.name)) return ''; // the country
if (/broth|stock|bouillon/i.test(h.text) && !LAND.test(h.text)) {
if (/\b(?:vegetables?|mushrooms?)\b/i.test(inner) && !LAND.test(inner)) return '';
const of = (/^ (?:of|from) (?:the )?[a-z]+/i.exec(t.slice(h.e, h.e + 24)) || [''])[0], shell = SHELLS.exec(before);
if (GROWN.test(before) || SWUM.test(before) || OF_FISH.test(of)) return '';
if (shell) { h.s -= shell[0].length; h.text = t.slice(h.s, h.e); }
if (shell || OF_SHELL.test(of)) return turn(h, 'sea', SEA);
}
if (k === 'meat' && only()) return D;
if (halal(n)) { blessed.push(h); return ''; }
return claim ? turn(h, 'claim', WHY.claim) : H;
}
if (k === 'enzymes' || k === 'dough') {
const right = n.open !== undefined && n.open >= h.e, close = right && !/[a-z]/i.test(t.slice(h.e, n.open).replace(BLEND, '')); // the bracket belongs to this word only when it stands right behind it
const own = t.slice(h.e, right && !close ? n.open : n.e), after = own.replace(BLEND, ''), near60 = t.slice(h.e, h.e + 60), lead = /(?:^|[,;:(\[.])([^,;:(\[.]*)$/.exec(before)[1], bare = `${lead} ${h.text}, ${own}`.replace(/non[- ]{0,3}animals?|animal[- ](?:(?:rennets?|enzymes?)[- ])?free|\b(?:no|not|never|without|free (?:of|from))[- ]+(?:any |an? |from |of |derived from |sourced from |made (?:with|from) )*animals?(?: [a-z]+)?/gi, '');
const mark = /^\s*([*\u2020\u2021^+]{1,3})/.exec(t.slice(h.e, h.e + 5));
if (!h.why) h.why = 'Enzymes can come from animals. The label does not say where these come from.';
if (k === 'enzymes' && ((!(/rennet|enzyme/i.test(h.text) ? /\b(?:milks?|cheeses?|curds?|cultures?)\b/i : /\b(?:cheeses?|curds?|rennets?)\b/i).test(t) && !hits.some(x => x.kind === 'cheese')) || /\b(?:digest\w*|probiotics?|enzyme (?:blend|complex|mix))\b/i.test(n.name) || within(n, /\b(?:enzymes?|probiotics?|digest\w*)\b/i))) h.kind = 'dough'; // no cheese far and wide
if (FINE_ONLY(n.name) || (n.up && closed(n.up) && FINE_ENZYME.test(n.up.name.trim()))) return ''; // "amylase enzymes", "invertase (an enzyme)"
if (halal(n) || fine || (/^animal/i.test(h.text) && /\bnon[- ]{0,3}$/i.test(before))) return '';
if (LAND.test(bare) && !/\bnot? /i.test(own)) { h.why = 'The label says this comes from an animal. It names no halal source.'; h.kind = 'rennet'; return claim ? turn(h, 'claim', WHY.claim) : H; }
if (BEFORE.test(before) || BEHIND.test(after) || NOT_ANIMAL.test(near60) || (mark && FOOTNOTE(mark[1]).test(t.slice(h.e + mark[0].length))) || (close && n.kids.length && n.kids.every(x => FINE_ENZYME.test(x.name)))) return '';
return claim ? turn(h, 'claim', WHY.claim) : BASE[k];
}
if (k === 'alcohol' || k === 'drink') {
if (n.up && closed(n.up) && /vinegar/i.test(n.up.name) && !(/alcohol|ethanol|mirin|sake$/i.test(h.text) && !/^\s*(?:cake|lees)/i.test(t.slice(h.e, h.e + 8)) && n.up.kids.some(x => x !== n && /vinegar/i.test(x.name)))) return ''; // what the vinegar was made of. Beside a vinegar it was put in
if (k === 'drink') {
const soft = /\b(?:non[- ]?alcoholic|alcohol[- ]free|de-?alcoholi[sz]ed|alcohol[- ]removed) (?:(?:red|white|rose|sparkling|craft|dark|light|brut) ){0,2}$/i.exec(before);
if (soft) { h.s -= soft[0].length; h.text = t.slice(h.s, h.e); return turn(h, 'free', 'The label says it holds no alcohol. A trace can stay.'); }
const taste = POURED.exec(t.slice(h.e, h.e + 60)), fake = /\bimitation\s+$/i.exec(before);
if (taste) h.e += taste[0].length;
if (fake) h.s -= fake[0].length;
h.text = t.slice(h.s, h.e);
if (taste || fake) return turn(h, 'dflavor', WHY.dflavor);
}
return k === 'alcohol' && within(n, /\b(?:extracts?|extractives?|flavou?r\w*|vanilla)\b/i) ? turn(h, k, WHY.alcohol) : H;
}
if (k === 'extract' && /coffee/i.test(h.text)) return '';
if (k === 'sea' && /^(?:dried )?(?:fish|anchovy|bonito|dashi)\b/i.test(h.text)) return '';
if (k === 'vanilla' && /alcohol[- ]?free\s+$/i.test(before)) return '';
if (BASE[k]) return BASE[k];
return halal(n) ? '' : D;
}
for (const h of hits) if (h.kind === 'cheese' && h.n && !h.n.zone.list && !h.n.zone.far) beyond.push(h.s);
const cheeses = hits.filter(h => h.kind === 'cheese' && h.n && h.n.zone.list), others = hits.filter(h => h.kind !== 'cheese');
for (const h of others) h.level = judge(h);
for (const h of cheeses) {
const n = h.n, mine = x => { for (let y = x; y; y = y.up) if (y === n || y.head === n) return true; return false; }, own = n.kids.length || nodes.some(x => x.head === n);
const inside = `${t.slice(h.e, n.e)} ${nodes.filter(x => x.head === n).map(x => t.slice(x.s, x.e)).join(', ')}`;
if (cheeses.some(x => x !== h && x.n !== n && mine(x.n)) || fine || halal(n)) h.level = '';
else if (others.some(x => (x.kind === 'enzymes' || x.kind === 'dough' || /animal/.test(x.why)) && x.s > h.s && mine(x.n) && x.level)) h.level = '';
else if (FINE_INSIDE.test(inside) || [...inside.matchAll(/(?:rennets?|enzymes?|coagulants?)/gi)].some(m => BEHIND.test(inside.slice(m.index + m[0].length))) || others.some(x => (x.kind === 'enzymes' || x.kind === 'dough') && x.s > h.s && mine(x.n) && x.n.zone.list)) h.level = ''; // its enzymes are named and fine
else if (own && (FRESH.test(h.text) || /imitation/i.test(h.text) || INSTEAD.test(t.slice(h.e, h.e + 34)) || (n.kids.length > 2 && MEATFREE.test(name) && !DAIRY.test(inside)))) h.level = '';
else if (own && SEASONED.test(t.slice(h.e, h.e + 50))) h.level = turn(h, 'cflavor', WHY.cflavor); // a seasoning with its own list, and no cheese in it
else h.level = claim ? turn(h, 'claim', WHY.claim) : M;
}
hits = [...others, ...cheeses].filter(h => h.level).sort((a, b) => a.s - b.s || b.e - a.e);
hits = hits.filter(h => !hits.some(x => x !== h && x.s < h.e && x.e > h.s && (RANK[x.level] > RANK[h.level] || (x.level === h.level && (x.e - x.s > h.e - h.s || (x.e - x.s === h.e - h.s && hits.indexOf(x) < hits.indexOf(h)))))));
let count = 0, all = 0, odd = 0, foreign = 0, cut = false;
const unsure = [];
const species = s => { const n = full && leaf(s), u = n && n.up; if (!u || !u.up || !closed(u) || u.kids.length > 3) return false; const own = tokens(u.name, 0, u.name.length), in_ = tokens(t, u.open, u.shut).filter(x => x.w.length > 2); return own.some(x => FOOD.has(x.w) || FOOD.has(x.w.replace(/s$/, '')) || STRICT[x.w]) && in_.length < 5 && in_.every(x => !known(x.w) || /^(?:fish|spp)$/.test(x.w)); }; // TILAPIA (OREOCHROMIS NILOTICUS)
lists.forEach((z, i) => {
const done = talk.find(x => x[0] >= z.s && x[0] < z.e && x[0] > z.s + 2), end = done ? done[0] : z.e, free = s => s < end && !notes.some(x => s >= x.s && s < x.e);
for (const n of z.tree.all) if (free(n.s)) { // "salt and pepper" are two, "natural and artificial flavors" is one
if (!n.kids.length && PRODUCT.test((tokens(n.name, 0, n.name.length)[0] || { w: '' }).w)) continue;
const parts = n.name.split(/\s(?:and|&|in|with|plus|or)\s/i).filter(x => tokens(x, 0, x.length).some(y => FOOD.has(y.w) || FOOD.has(y.w.replace(/s$/, '')) || STRICT[y.w])).length;
count += parts || (tokens(n.name, 0, n.name.length).some(y => y.w.length > 2 && !SAID.has(y.w) && !/^\d/.test(y.w)) ? 1 : 0);
}
const w = tokens(t, z.s, z.e).filter(x => free(x.s));
for (const n of z.tree.all) if (free(n.s) && Object.hasOwn(SLIPS, n.name.toLowerCase())) unsure.push({ word: n.name, level: STRICT[SLIPS[n.name.toLowerCase()]] });
for (const m of t.slice(z.s, z.e).matchAll(SLIP)) if (free(z.s + m.index)) unsure.push({ word: m[0], level: H });
w.forEach((x, j) => {
const next = w[j + 1], pair = next && /^\s+$/.test(t.slice(x.e, next.s)) && x.w.length < 8 && next.w.length < 8 && (!known(x.w) || !known(next.w)) && STRICT[x.w + next.w] ? x.w + next.w : '', like = pair || near(x.w);
if (!like && pieces(x.w)) { // the space is missing: which words are they?
let all = pieces(x.w); SAFE.forEach(re => each(re, all, (s, y) => { all = all.slice(0, s) + ' '.repeat(y - s) + all.slice(y); })); // "chocolateliquor"
const hit = findWords(all).map(f => KIND[f.id]).filter(y => y);
for (const o of OWN) each(o.re, all, () => hit.push(o.kind));
const kind = all.split(' ').map(y => STRICT[y]).find(y => y) || (hit.length ? BASE[hit[0]] || D : '');
if (kind) unsure.push({ word: t.slice(x.s, x.e), level: kind });
}
if (like) unsure.push({ word: pair ? t.slice(x.s, next.e) : t.slice(x.s, x.e), level: STRICT[like] });
if (x.w.length < 3 || /^\d/.test(x.w) || species(x.s)) return;
all++;
if (ABROAD.has(x.w)) { odd++; foreign++; } else if (!known(x.w) && !(x.w.length > 6 && CHEMICAL.test(x.w))) odd++;
});
if (done) z.shut = true;
else if (z.shut && !(z.kind === 'free' && zones.some(x => x.kind === 'list'))) { // the name of the food before the heading is no list
const next = zones.slice(zones.indexOf(z) + 1), own = next.findIndex(x => x.kind === 'list'), more = own < 0 ? next : next.slice(0, own);
const item = n => foods(t, n) && !/\d/.test(n.name) && /^\s*[,;]/.test(t.slice(n.e, n.e + 3));
if (z.tree.left || !/[.!][\s*"')\]]*$/.test(t.slice(z.s, z.e))) {
if (more.some(x => (x.list && !full) || beyond.some(s => s >= x.s && s < x.e)) || more.reduce((sum, x) => sum + (x.list ? 0 : x.tree.all.filter(item).length), 0) > (full ? 1 : 0)) z.cut = cut = true;
else if (!full) z.shut = false;
} else for (const x of more) for (let a = t.indexOf('\n', x.s), b; a >= 0 && a < x.e; a = b) { // even behind a full stop: a line of its own that is a piece of a list, with a word that decides
b = t.indexOf('\n', a + 1); if (b < 0 || b > x.e) b = x.e;
if (beyond.some(s => s > a && s < b) && x.tree.all.filter(n => n.e > a + 1 && n.s < b && item(n)).length > 1) z.cut = cut = true;
}
}
if (beyond.length && (z.kind === 'cook' || z.kind === 'other')) z.cut = cut = true; // a list with no heading of its own, and a word that decides stands somewhere beside it
if (broken(t, { ...z, e: end }, done ? parse(t, z.s, end) : z.tree, !full)) z.cut = cut = true;
if (i && !z.list) z.opened = true;
});
if (halves.length || torn(t)) cut = true;
const title = z => /[^\n.;)\]]*$/.exec(t.slice(Math.max(0, z.s - 90), z.s))[0];
const bare = z => {
const x = t.slice(z.s, z.e).replace(/\n/g, ' '), m = TREATED.exec(x) || SOLUTION.exec(x);
if (m && !OTHER_FOOD.test(`${title(z)} ${x.slice(0, m.index)}`)) return true;
if ((NITRITE.test(x) && !FROM_SEA.test(x)) || (NITRATE.test(x) && !KEEPS.test(x))) return true;
return /\bwater\b/i.test(x) && ADDED.test(x) && tokens(x, 0, x.length).every(y => y.w.length < 3 || /^\d/.test(y.w) || BRINE.has(y.w));
};
const brine = !blessed.length && (lists.some(bare) || lists.every(z => EXTRA.test(title(z)) && !OTHER_FOOD.test(title(z))));
const tops = lists.flatMap(z => z.tree.top.kids.map(n => n.name.replace(/[^a-z' -]+/gi, ' ').replace(/\s+/g, ' ').trim())).filter(Boolean), face = blessed.length ? null : front(name);
const soyish = tops.slice(0, 3).some(x => PLANT_BODY.test(x)), plant = !!face && (/\b(?:plant[- ]based|vegan|vegetarian|meatless|chik'?n|veggie)\b/i.test(main) || (soyish && !/phosphate|nitrite/i.test(main)));
const own = !!face && (soyish || tops.some((x, i) => (!i && /\bonions$/i.test(x)) || (BODY.test(x) && !/\b(?:dehydrated|granulated|powdered)\b/i.test(x))));
const beside = !face || plant || (face.kind === 'gelatin' && GELS.test(main)) || (face.kind === 'drink' && /\b(?:ginger|root|birch|sassafras)\b/i.test(main)) || (face.kind !== 'pork' && SWIMS.test(tops[0] || '')); // the name tells nothing against the list
const sure = !beside && face.kind !== 'gelatin' && (!own || face.hard) && !face.taste && !(face.halal && face.kind === 'meat') && (face.itself || brine || count < 2);
const byName = () => ({ answer: H, line: face.kind === 'pork' ? `The name says ${face.word}. The list only names what was added to it.` : face.kind === 'drink' ? `The name says ${face.word}, a drink with alcohol.` : `The name says ${face.word}, and no halal source is named.`,
deciders: [{ word: face.word, start: -1, end: -1, why: WHY.front[face.kind] }], none: null, count });
const kind = main.replace(/\b(corn|oat|almond|flax ?seed|nut|matzo) meal\b/gi, '$1').replace(/\([^()]*\)|\bnatural flavou?rs?\b/gi, ' '), body = tokens(kind, 0, kind.length).filter(x => x.w.length > 2 && !/^\d/.test(x.w));
const one = full && count < 2 && !!body.length && !FINISHED.test(kind) && (hits.length > 0 || (count === 1 && all > 0 && (!odd || (odd * 2 <= all && body.some(x => FOOD.has(x.w) || FOOD.has(x.w.replace(/s$/, '')))))));
if (count < 2 && !one) return foreign > 1 && foreign * 2 >= all ? none('language', '', count) : sure && count ? byName() : none('short', '', count);
if (foreign > 2 && foreign * 2 >= all) return none('language', '', count);
const whole = h => { // on a cut list only a word that surely ended counts
const z = h.n.zone, end = t.slice(0, z.e).trimEnd().length;
return !z.cut || (h.e < end && !(h.n.open !== undefined && h.n.shut === undefined && h.n.open >= h.s) && !(h.n.up && h.n.up.up && !closed(h.n.up) && /halal/i.test(h.n.up.name)));
};
const note = !warned.length ? '' : `${warned.some(h => h.note === 'may') ? `The pack warns about traces of ${two(warned.filter(h => h.note === 'may'))}` : `The pack says the same factory handles ${two(warned)}`}. That is not listed as an ingredient.`;
const give = level => {
const those = hits.filter(h => h.level === level && (!cut || whole(h))), mine = level === D ? those : strongest(those);
return { answer: level, line: sentence(level, mine), deciders: mine.map(h => { const s = at[h.s], e = at[h.e - 1] + 1, own = text.slice(s, e); return { word: (/[\n\r]/.test(own) || HIDDEN.test(own) ? h.text : own).replace(/\s+/g, ' ').trim(), start: s, end: e, why: level === H && h.kind !== 'pork' && PIG.test(h.text) ? 'From a pig.' : h.why }; }), none: null, count, note: level === H ? '' : note };
};
if (hits.some(h => h.level === H && (!cut || whole(h)))) return give(H);
if (sure) return byName();
if (cut) return none('cut', '', count);
if (brine) return none('cut', 'brine', count);
const top = [M, D].find(l => hits.some(h => h.level === l)) || '', worry = unsure.find(x => RANK[x.level] > (RANK[top] || 0));
if (worry) return { ...none('cut', '', count), line: `We cannot read one word for sure: \u201c${worry.word.replace(/\s+/g, ' ')}\u201d. Look at it on the pack and type it in.` };
if (!(one && top) && odd > all * (one ? .5 : top ? .4 : .2)) return none(foreign * 2 > odd ? 'language' : 'cut', foreign * 2 > odd ? '' : 'blur', count);
if (top) return give(top);
if (OTHER.test(main)) return none('language', '', count); // a word in Arabic or Chinese letters: nobody here knows what it says
if (!beside && face.taste && face.kind !== 'gelatin' && /\b(?:flavou?rs?|flavou?rings?|seasonings?|smoke)\b/i.test(main)) return { answer: D, line: `It depends on the ${face.word} flavor. The label does not say what it is made from.`, deciders: [{ word: face.word, start: -1, end: -1, why: WHY.front.taste }], none: null, count };
if (!beside) return { ...none('cut', '', count), line: `The name says ${face.word}, but this list does not.` };
if (!shaped(lists, t, full, told)) return full ? none('short', '', count) : none('empty', 'lost', count);
const meat = [...new Set(blessed.map(h => label(h).replace(/\b(?:halal|zabihah?|certified)\s*/g, '').trim()).filter(Boolean))].slice(0, 2).join(' and ');
return { answer: 'HALAL', line: `Nothing haram is listed.${meat ? ` The label calls its ${meat} halal.` : ''}`, deciders: [], none: null, count, note };
};
})();
return { autoAnswer };
})(), ...(() => {
const cleanName = (() => {
const set = s => new Set(s.split(' '));
const CAPS = set('BBQ USA US UK NY PB MSG DHA OJ II III IV GMO BLT GF KC XL XXL IPA TGI CVS IGA V8 PB2 A&W 7UP RXBAR NOS C4 G2 XXTRA KFC NFL NBA NHL MLB NCAA WWE B12 AHA DIY PB&J MCT CBD BCAA');
const LITTLE = set('a an and as at by con de del du e et for from in la of on or the to with y');
const pairs = (s, by = ' ') => new Map(s.split(by).map(x => x.split('=')));
const WRITE = pairs("m&m's=M&M's m&ms=M&M's nestle=Nestl\u00e9 mccormick=McCormick mccafe=McCaf\u00e9 lacroix=LaCroix sunchips=SunChips sweetarts=SweeTarts skinnypop=SkinnyPop popcorners=PopCorners smartsweets=SmartSweets starkist=StarKist spaghettios=SpaghettiOs digiorno=DiGiorno belgioioso=BelGioioso morningstar=MorningStar bodyarmor=BodyArmor payday=PayDay yocrunch=YoCrunch h-e-b=H-E-B haagen-dazs=H\u00e4agen-Dazs haagen=H\u00e4agen ragu=Rag\u00fa tajin=Taj\u00edn nescafe=Nescaf\u00e9 jalapeno=Jalape\u00f1o jalapenos=Jalape\u00f1os jalapeo=Jalape\u00f1o jalapeos=Jalape\u00f1os limon=Lim\u00f3n limn=Lim\u00f3n acai=A\u00e7a\u00ed aa=A\u00e7a\u00ed crme=Cr\u00e8me brulee=Br\u00fbl\u00e9e brle=Br\u00fbl\u00e9e pina=Pi\u00f1a pia=Pi\u00f1a gruyere=Gruy\u00e8re gruyre=Gruy\u00e8re entree=Entr\u00e9e puree=Puree smores=S'mores");
const FULL = pairs('lcky=lucky chrms=charms frstd=frosted frty=fruity tstd=toasted mrshmlws=marshmallows mrshmlw=marshmallow chrs=cheerios shrd=shredded crnchy=crunchy gnt=giant flvrd=flavored flvd=flavored flvr=flavor flav=flavor choc=chocolate choclate=chocolate chocoalte=chocolate chs=cheese chse=cheese chz=cheese chdr=cheddar ched=cheddar chedr=cheddar chkn=chicken chckn=chicken chix=chicken tky=turkey ssg=sausage strwbry=strawberry strwbrry=strawberry strwb=strawberry blubry=blueberry raspbry=raspberry bry=berry brry=berry frt=fruit snck=snack sncks=snacks snk=snack crkr=cracker crkrs=crackers pnut=peanut btr=butter bttr=butter crml=caramel carml=caramel vnlla=vanilla orgnc=organic orig=original orgnl=original wht=white whl=whole wg=whole-grain grn=green grns=greens crnch=crunch crnchy=crunchy tst=toast cinn=cinnamon cinnmn=cinnamon wtr=water jce=juice swt=sweet swtnd=sweetened ckies=cookies ckie=cookie pwdr=powder pwdrd=powdered sce=sauce drsng=dressing ygrt=yogurt yoghurt=yogurt unswt=unsweetened unsltd=unsalted sltd=salted rstd=roasted hny=honey mstrd=mustard brd=bread bkd=baked');
const UNIT = String.raw`(?:fl\.?\s?(?:oz|ounces?)|fluid\s?(?:oz|ounces?)|oz|ozs|onz|ounces?|z|grams?|gr|gm|g|kg|mg|ml|cl|lt|l|liters?|litres?|lbs?|pounds?|#|ct|cts|count|counts|pk|pks|packs?|pc|pcs|pieces?|ea|each|qt|quarts?|gal|gallons?|pt|pints?|inch(?:es)?|in|"|cans?|bottles?|sleeves?|pouches|tubes?|cartons?)`;
const NUM = String.raw`(?:\d+(?:[.,]\d+)?|\.\d+)`;
const SIZE = new RegExp(String.raw`(^|[^A-Za-z0-9&.])[#(]?((?:${NUM}\s?(?:[xX*/]|-|\u2013|to)\s?)*${NUM}\s?-?\s?${UNIT})(?![A-Za-z])\.?\)?`, 'gi');
const CONTENT = /^\s?(?:of |net |less |added |total |plant |whey |whole )*(?:protein|fiber|sugars?|carbs?|cbd|thc|caffeine|collagen|grain|fat|sodium|electrolytes)\b/i;
const GLUED = new RegExp(String.raw`([A-Za-z])${NUM}\s?[xX]\s?${NUM}\s?${UNIT}(?![A-Za-z])`, 'gi'); // FAT1X17.900 OZ
const PACK = /\b(?:(?:family|giant|party|fun|king|queen|snack|share|sharing|single|value|big|mega|jumbo|treat|club|theat(?:er|re)|movie|gift|bonus|super|xl|xxl|extra large|fiesta|standard|regular|travel|on the go|grab ?(?:&|and|n) ?go|stand[- ]?up|re-?sealable|reclosable|zip|plastic|glass|paper|peg|lay ?down|slim|sleek|aluminum|individually wrapped|unwrapped|bulk|multi|retail|display|shipper|case|box of|bag of)[\s-]+(?:sizes?|sz|packs?|packages?|bags?|boxe?s?|cans?|bottles?|jars?|tubs?|pouch(?:es)?|wrappers?|displays?|shippers?|cartons?|case|trays?)|stay fresh|multi-?packs?|net\s?wt\.?|net weight|per (?:package|box|bag|case)|shelf stable|pre-?priced|upc|bogo|promo|custom exclusive sku|clean label|individually wrapped|frozen meal|ready to eat bulk|bags?[- ]in[- ](?:a[- ])?box)\b\.?/gi;
const TAIL = /[\s,]+(?:bags?|boxe?s?|cans?|bottles?|jars?|tubs?|pouch(?:es)?|cartons?|canisters?|wrappers?|packages?|packs?|pkgs?|sleeves?|trays?|cases?|pk|pks|ct|ea|each|oz|lbs?|size|singles?|caddy|caddies|display)\s*$/i;
const CODES = /(^|[\s,(-])(?:(?:SS|MP|BD|SP|HD|PB|TP)\s+FSH|FSH|IW|I\/W|I\.W\.|IWS?|CN|MWWM|OSB|MBG|ESL|NAE|SWJ|IQF|ONZ|SKU|PDQ|DSD|SRP|TSMB|BX|PCH|EA|CT|PK|PKG|OZ|LTO|KLG|QBR|WR|SS|MP|FP|FZN|SGL|MPK|TPG|RTE|WGS)(?=$|[\s,)-])/g;
const FLAVOR = /(?:,\s*)?\b(?:(?:naturally|artificially)(?:\s*(?:&|and|or)\s*(?:naturally|artificially))?\s+(?:flavou?red|sweetened)|(?:with\s+)?(?:other\s+)?(?:natural|artificial)(?:\s*(?:&|and|or)\s*(?:natural|artificial))?\s+flavou?rs?|flavou?red)\b/gi;
const TASTE = /\b(?:chicken|beef|pork|bacon|turkey|ham|sausage|pepperoni|chorizo|shrimp|crab|lobster|clam|fish|lamb|steak|meat|rum|wine|beer|bourbon|whiskey)\s*$/i; // chicken flavored noodles are not chicken noodles
const SIGNS = /[\u00ae\u2122\u00a9\u2120*\u2020\u2021\ufffd^~]|\((?:r|tm|sm|c)\)|\[[\w -]*(?::[\w -]*)?\]|^\W*(?:(?:do not use|discontinued|inactive|obsolete)[_\s:;.!-]+|(?:zz+|x{3,}|disc|new|old|test)[_:;!]+)(?=[\s\w])/gi;
const MATTERS = /\b(?:beef|bacon|chicken|turkey|pork|hams?|cheeses?|meat|meatless|gelatin|lard|sausages?|pepperoni|salami|jerky|duck|lamb|veal|goat|steak|broth|fish|shrimp|crab|lobster|clams?|plant[- ]based|vegan|vegetarian|veggie|kosher|halal|imitation|rum|wine|beer|bourbon|whiskey|brandy|liqueur|alcohol|alcoholic|marshmallows?)\b/gi, SAME = new RegExp(`${MATTERS.source}(?:[ -]${MATTERS.source})*`, 'gi');
const KNOWN = [
['doritos takis santitas', /(?:rolled )?tortilla (?:chips?|snacks?)/i], ['lays ruffles cape cod zapps miss vickies', /potato chips?/i], ['pringles', /(?:potato )?crisps|potato chips?/i], ['cheetos funyuns', /snacks?/i], ['fritos', /corn (?:chips|snacks)/i],
['oreo', /(?:(?:chocolate|creme) )?sandwich cookies|cookies/i], ['nutter butter', /(?:peanut butter )?(?:sandwich )?cookies/i], ['chips ahoy', /cookies/i], ['cheez it ritz goldfish triscuit wheat thins', /(?:baked )?(?:snack )?crackers|baked snacks?|snacks/i], ['pop tarts kelloggs pop tarts', /toaster pastries/i],
['sour patch swedish fish trolli haribo airheads starburst skittles nerds sweetarts laffy taffy mike and ike hot tamales jolly rancher black forest albanese warheads sour punch hi chew mamba now and later twizzlers red vines life savers jelly belly m and ms kit kat kitkat twix snickers milky way reeses hersheys butterfinger 3 musketeers almond joy', /(?:(?:soft (?:&|and) )?chewy |gumm[iy] |bite size )?cand(?:y|ies)(?: bars?)?/i],
['coca cola coke diet coke pepsi diet pepsi dr pepper mountain dew mtn dew fanta a and w crush sunkist barqs mug squirt canada dry jarritos cheerwine big red faygo', /soft drink|soda|cola/i], ['sprite 7up 7 up starry sierra mist', /(?:lemon[- ]lime )?(?:soft drink|soda)/i],
['red bull monster rockstar celsius bang reign alani nu ghost nos c4', /energy (?:drinks?|supplement)/i], ['gatorade powerade bodyarmor', /thirst quencher|sports drink/i], ['cheerios froot loops frosted flakes lucky charms cinnamon toast crunch trix cocoa puffs', /(?:(?:(?:lightly|slightly) )?sweetened )?(?:whole grain )?(?:oat |corn )?cereal/i], ['gushers fruit roll ups fruit by the foot', /fruit snacks/i],
];
const KINDS = /(?:^| )(?:tortilla chips|potato chips|corn chips|chips|crisps|candy|candies|gummies|gum|mints|cookies|crackers|cereal|granola|bars?|soda|cola|soft drink|energy drink|sparkling water|seltzer|juice|juice drink|iced tea|tea|coffee|ice cream|frozen yogurt|sorbet|sherbet|popcorn|pretzels|yogurt|pizza|noodles|ramen|waffles|pancakes|rice cakes|rice|bread|bagels|tortillas|muffins|cakes?|cupcakes|donuts|doughnuts|brownies|pies?|soup|salsa|hummus|dressing|sauce|jelly|preserves|pudding|milk|creamer|marshmallows|kombucha|almonds|cashews|peanuts|pistachios|mixed nuts|trail mix|jerky|pasta|oatmeal|shake)$/i;
const BRANDS = pairs("kellogg company us=Kellogg's;general mills sales=General Mills;dpritos=Doritos;red bull north america=Red Bull;kashi us=Kashi;kettle foods=Kettle Brand;the hershey company=Hershey's;the coca cola company=Coca-Cola;the minute maid company=Minute Maid;jelly belly candy company=Jelly Belly;cheez it=Cheez-It;coca cola=Coca-Cola;mtn dew=Mtn Dew;reeses=Reese's;pop tarts=Pop-Tarts;jack links=Jack Link's;totinos=Totino's;welchs=Welch's;motts=Mott's;arizona=AriZona;capand crunch=Cap'n Crunch;sunnyd=SunnyD;yoo hoo=Yoo-hoo;annies=Annie's;pop secret=Pop Secret;snyders of hanover=Snyder's of Hanover;dum dums=Dum Dums;brachs=Brach's;kitkat=KitKat;frosted mini wheats=Frosted Mini-Wheats;kind=KIND;nutri grain=Nutri-Grain;slimfast=SlimFast;reddi wip=Reddi-wip;ore ida=Ore-Ida;jose ole=Jos\u00e9 Ol\u00e9;franks redhot=Frank's RedHot;rice a roni=Rice-A-Roni;coffee mate=Coffee mate;ibc=IBC;la costena=La Coste\u00f1a;schar=Sch\u00e4r;lesserevil=LesserEvil;yumearth=YumEarth;harry and david=Harry & David;malt o meal=Malt-O-Meal;powerbar=PowerBar;one=ONE;think=think!;zoneperfect=ZonePerfect;gomacro=GoMacro;owyn=OWYN;sazon goya=Saz\u00f3n Goya;a1=A.1.;innovasian=InnovAsian;hunts=Hunt's;seapak=SeaPak;bar s=Bar-S;superpretzel=SuperPretzel;baskin robbins=Baskin-Robbins;fatboy=FatBoy;trumoo=TruMoo;liberte=Libert\u00e9;lala=LALA;just=JUST;stok=SToK;davinci=DaVinci;chick fil a=Chick-fil-A;tapatio=Tapat\u00edo;baken ets=Baken-ets;shoprite=ShopRite;se grocers=SE Grocers;winco=WinCo;winn dixie=Winn-Dixie;7 up=7UP", ';');
const words = s => plain(s).split(' ').filter(Boolean), loud = s => (s.match(/[A-Z]/g) || []).length > (s.match(/[a-z\u00e0-\u00ff]/g) || []).length;
const SPOKEN = set('dr mr mrs ms st jr sr ft lb oz nd rd th pk ct mt hr pt vs ss');
function wordCase(w, first, shout, end) {
const [, a, b, c] = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su.exec(w), low = b.toLowerCase();
if (!b) return w;
if (WRITE.has(low)) return a + WRITE.get(low) + c;
if (CAPS.has(b.toUpperCase()) && (b.length > 2 || shout || b === b.toUpperCase())) return a + b.toUpperCase() + c;
if (/^[bcdfghjklmnpqrstvwxz]{2}'s$/i.test(b)) return `${a}${b.slice(0, 2).toUpperCase()}'s${c}`;
if (!shout && b !== low) return w;
if (!first && !end && LITTLE.has(low)) return a + low + c;
if (shout && !SPOKEN.has(low) && /^[bcdfghjklmnpqrstvwxz]{2,3}$/.test(low)) return a + b.toUpperCase() + c; // HT Traders
if (/\d/.test(b) && !/[A-Za-z]{3}/.test(b)) return a + (/^\d+(?:g|mg)$/i.test(b) ? low : b.toUpperCase()) + c;
const out = low.replace(/(^|[-&/(.+])(\p{L})/gu, (x, p, l) => p + l.toUpperCase()).replace(/^([DLO])'(\p{L})(?=\p{L}{2})/u, (x, p, l) => `${p}'${l.toUpperCase()}`).replace(/^Mc(\p{L})/u, (x, l) => `Mc${l.toUpperCase()}`);
return a + out + c;
}
function cased(s) {
const shout = loud(s) || !/[A-Z]/.test(s), out = [], all = s.split(' ');
for (const w of all) out.push(wordCase(w, !out.length || /[.:!(]$/.test(out[out.length - 1]), shout || (w === w.toUpperCase() && w.replace(/[^A-Z]/g, '').length > 3), out.length === all.length - 1));
return out.join(' ');
}
const UNITS = [[/^(?:fl|fluid)/i, 'fl oz'], [/^(?:oz|onz|ounce|z)/i, 'oz'], [/^(?:ct|count|pc|piece|ea)/i, 'count'], [/^(?:pk|pack)/i, 'pack'], [/^(?:lb|pound|#)/i, 'lb'], [/^(?:g|gr|gm|grams?)$/i, 'g'], [/^ml/i, 'ml'], [/^(?:l|lt|lit)/i, 'L'], [/^gal/i, 'gal'], [/^(?:in|")/i, 'inch']];
function sizeText(found) {
const out = [];
for (const x of found) { const m = new RegExp(`^(.*?${NUM})\\s?-?\\s?(${UNIT})$`, 'i').exec(x), u = m && UNITS.find(y => y[0].test(m[2])); if (u) out.push(`${m[1].replace(/\s+/g, '').replace(/^1[xX*]/, '').replace(/[xX*]/g, ' x ').replace(/^\./, '0.').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')} ${u[1]}`); }
return [...new Set(out)].slice(0, 2).join(', ');
}
function brandOnly(brand) {
const s = cased(String(brand || '').replace(SIGNS, ' ').replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/,? (?:inc|llc|l\.l\.c|ltd|corp|corporation|incorporated)\.?$/i, '').replace(/\s+/g, ' ').trim());
const t = s.replace(/[\s,;.-]+$/, ''), k = plain(t);
return BRANDS.get(k) || t;
}
return function cleanName(name, brand) {
let b = brandOnly(brand);
const short = b.replace(/(?:[\s,]+(?:company|companies|co|inc|llc|ltd|corp|corporation|usa?)\.?)+$/i, '').replace(/^the /i, ''), says = ` ${plain(name)} `;
if (short !== b && short && [' ', 's '].some(x => says.startsWith(` ${plain(short)}${x}`))) b = short; // RICH'S, COOKIE of the Rich Products Corporation
const bw = words(b), found = [];
let s = String(name || '').replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/""/g, '"').replace(SIGNS, ' ').replace(SIGNS, ' ');
s = s.replace(/^gmills\s+(?=\w)/i, '').replace(/\bwhl\s+grns?\b/gi, 'WHOLE GRAIN').replace(/\bwhl\s+wht\b/gi, 'WHOLE WHEAT').replace(/\bw(?=\s+mrsh)/gi, 'WITH').replace(/\bcjile\b/gi, 'chile').replace(/([A-Za-z]{3})(?=\d+(?:\.\d+)?\s?(?:oz|ounces?|pk|ct|lbs?)\b)/gi, '$1 ');
if (loud(s)) s = s.replace(/[A-Za-z]+(?![A-Za-z'])/g, w => (FULL.has(w.toLowerCase()) ? FULL.get(w.toLowerCase()).replace('-', ' ').toUpperCase() : w));
const cut = (x, a, z, at, all) => { if (/\dm?g$|\d m?g(?:ram)?s?$|grams?$/i.test(z) && CONTENT.test(all.slice(at + x.length))) return x; found.push(z); return `${a} `; };
s = s.replace(/\d{1,2}\/\d{1,2}\/\d{2,4}(?: \d+:\d+(?::\d+)?)?/g, ' ').replace(GLUED, '$1 ').replace(SIZE, cut).replace(SIZE, cut).replace(PACK, ' ').replace(CODES, '$1 ').replace(CODES, '$1 ');
s = s.replace(FLAVOR, (x, at) => (/flavou?red/i.test(x) && !/natural|artificial/i.test(x) && TASTE.test(s.slice(0, at)) ? ' flavor' : ''));
s = s.replace(/\(\s*[,;.&-]*\s*\)|\[\s*\]/g, ' ').replace(/\s+([,;:.!?)])/g, '$1');
let parts = [];
for (let p of s.split(/\s*[,;|\u2022]\s*|\s+[-\u2013]\s+|\s*:\s+/)) {
p = p.replace(/\s+/g, ' ').replace(/^[\s\-.&/*+_"]+|[\s\-.&/*+_]+$/g, '');
for (let q = ''; q !== p;) { q = p; p = p.replace(TAIL, '').replace(/[\s\-.&/]+$/, ''); }
if (/[A-Za-z]/.test(p) && !TAIL.test(` ${p}`)) parts.push(p);
}
const lead = p => { const w = p.split(' '); let i = 0, k = 0; while (i < w.length && k < bw.length) { const x = words(w[i]); if (!x.every((y, j) => y === bw[k + j] || `${y}s` === bw[k + j] || y === `${bw[k + j]}s`)) return -1; k += x.length; i++; } return k === bw.length ? i : -1; };
if (bw.length) parts = parts.map(p => { for (let i = lead(p); i > 0; i = lead(p)) p = p.split(' ').slice(i).join(' ').replace(/^[\s\-.&/!]+/, ''); return p; }).filter((p, i, all) => p && !(all.length > 1 && words(p).length < bw.length && words(p).join(' ').length > 3 && ` ${bw.join(' ')} `.startsWith(` ${words(p).join(' ')} `)));
const guard = x => (x.match(MATTERS) || []).map(y => y.toLowerCase().replace(/s$/, '')), have = new Set(words(parts[0] || ''));
let base = parts[0] || '', rest = [];
for (const p of parts.slice(1)) { const w = words(p).filter(x => !/^(?:and|flavors?|flavored|with|natural|the|of)$/.test(x)); if (w.length && !w.every(x => have.has(x))) { rest.push(p); w.forEach(x => have.add(x)); } }
if (rest.length > 2 && rest.every(p => p.split(' ').length < 4)) rest = rest.filter(p => guard(p).length);
if (rest.length && KINDS.test(base) && rest[0].split(' ').length < 4 && !/^(?:an?|and|or|the|\d+\s?m?g)\b|\b(?:with|in|made|free|no|for)\b/i.test(rest[0]) && !KINDS.test(rest[0]) && !(MATTERS.lastIndex = 0, MATTERS.test(rest[0]))) base = `${rest.shift()} ${base}`;
let out = [base, ...rest].join(', ');
for (const [who, what] of KNOWN) {
const k = bw.join(' '); if (!k || !(` ${who} `.includes(` ${k} `) || ` ${who} `.includes(` ${bw.slice(0, 2).join(' ')} `) || (bw[0].length > 3 && ` ${who} `.includes(` ${bw[0]} `)))) continue;
const m = what.exec(out); if (!m || /\bhard\s$/i.test(out.slice(0, m.index)) || /^[a-z]/i.test(out.slice(m.index + m[0].length)) || /[a-z]$/i.test(out.slice(0, m.index))) continue;
out = `${out.slice(0, m.index)} ${out.slice(m.index + m[0].length)}`.replace(/\s+/g, ' ').replace(/\s(?=[,!])/g, '').replace(/,+/g, ',').replace(/^[\s,&-]+|[\s,&-]+$/g, '');
}
if (out.length > 64) { // whole pieces of a long name, else whole words, but never without the words that matter
const all = out, k = all.slice(0, 65).lastIndexOf(', ');
out = (k > 18 ? all.slice(0, k) : all.slice(0, 61).replace(/\s+\S*$/, '')).replace(/(?:[\s,&(-]+(?:with|and|in|of|on|a|an|the|for|made|from|no|to|or|over|topped|covered|filled|layered|served|blend|plant)?)+$/i, '');
const lost = [...new Set(guard(all.slice(out.length)))].filter(x => !guard(out).includes(x)), bits = all.slice(out.length).split(', ').map(x => x.trim()).filter(x => x.length < 36 && guard(x).some(y => lost.includes(y)));
const open = lost.filter(x => !guard(bits.join(' ')).includes(x)), more = [...new Set((all.slice(out.length).match(SAME) || []).filter(x => guard(x).some(y => open.includes(y))).map(x => x.toLowerCase()))];
out = [out, ...bits].join(', ') + (more.length ? `${/ with /i.test(out) ? ',' : ' with'} ${more.join(' and ')}` : '');
}
if ((out.match(/\(/g) || []).length > (out.match(/\)/g) || []).length) out = out.replace(/\s*\([^)]*$/, x => (guard(x).length ? x.replace('(', '') : ''));
const last = (/\w+\W*$/.exec(String(name || '')) || [''])[0].toLowerCase(); // no name ends in the middle: Crunchy and (Chewy Candy)
for (let q = ''; q !== out;) { q = out; out = out.replace(/[\s,&-]+(with|and|or|of|in|for|from|by|the|an?|lightly|slightly|artificially|partially|freshly|(?:in|with|and|&) extra)?$/i, (x, w = '') => (/^(?:with|and|or|of|)$/i.test(w) || !last.startsWith(w.toLowerCase()) ? '' : x)); }
out = cased(out.replace(/\s+/g, ' ').trim()).replace(/\bflamin'? hot\b/gi, "Flamin' Hot");
const inside = bw.length && ` ${words(out).join(' ')} `.includes(` ${bw.join(' ')} `);
let k = 0; // Eggo Waffles, Waffles Buttermilk
if (!inside) { const B = b.split(' '), n = out.split(' '); k = Math.min(B.length, n.length); while (k && words(B.slice(-k).join(' ')).join(' ') !== words(n.slice(0, k).join(' ')).join(' ')) k--; out = n.slice(k).join(' '); }
return { name: inside ? out : [b, out].filter(Boolean).join(' '), size: sizeText(found) };
};
})();
const foodByBarcode = (() => {
const OWN = {"shards": 5987, "v": "43e356"}; // null, or { shards, v }: how many files there are, and which edition
const FIELDS = 'code,product_name,product_name_en,brands,ingredients_text,ingredients_text_en,last_modified_t';
const TIME = 6000;
const SIGNS = { amp: '&', quot: '"', apos: "'", '#39': "'", '#039': "'", nbsp: ' ', lt: '<', gt: '>' };
const plainText = s => String(s || '').replace(/&(#?\w+);/g, (x, k) => SIGNS[k.toLowerCase()] || x);
const tidy = s => plainText(s).replace(/\s+/g, ' ').trim();
const day = t => (t > 0 ? new Date(t * 1000).toISOString().slice(0, 10) : '');
async function get(url, all) { // a list that does not come within the time limit does not come at all
const stop = new AbortController(), clock = setTimeout(() => stop.abort(), TIME);
try {
const r = await fetch(url, { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
if (r.ok) return await r.json();
if (r.status !== 404) all.heard = false; // 404 is an answer: they do not know it
} catch (e) { all.heard = false; } finally { clearTimeout(clock); }
return null;
}
async function own(code, all) { // <n>.json = { b: [brands], l: [lists], p: { "<13 digits>": [name, brand no., list no., days since 2000] } }
if (!OWN) return null;
const root = document.querySelector('script[data-root]').dataset.root;
const d = await get(new URL(`${root}foods/${Number(code.slice(0, 10)) % OWN.shards}.json?${OWN.v}`, location.href).href, all);
const x = d && d.p && d.p[code];
return x ? { name: x[0], brand: d.b[x[1]], ingredients: d.l[x[2]], source: 'usda', date: x[3] ? day((x[3] + 10957) * 86400) : '' } : null;
}
async function off(code, all) {
const ask = /^00000\d{8}$/.test(code) ? code.slice(5) : code; // the short number on small packs is stored short
const d = await get(`https://world.openfoodfacts.org/api/v2/product/${ask}.json?fields=${FIELDS}`, all), p = d && d.product;
if (!p) return null;
const name = tidy(p.product_name_en || p.product_name), brand = tidy(String(p.brands || '').split(',')[0]);
const list = plainText(p.ingredients_text_en || p.ingredients_text).replace(/_/g, '').replace(/[ \t]+/g, ' ').trim();
return name || brand || list ? { name, brand, ingredients: list, source: 'off', date: day(p.last_modified_t) } : null;
}
function inside(text) { // 14 digits with 1 to 8 in front is the number of a carton: it counts for the pack inside
const d = String(text || '').replace(/[\s-]/g, '');
const last = s => (10 - [...s].reverse().reduce((n, c, i) => n + c * (i % 2 ? 1 : 3), 0) % 10) % 10;
return /^[1-8]\d{13}$/.test(d) && last(d.slice(0, 13)) === +d[13] ? d.slice(1, 13) + last(d.slice(1, 13)) : '';
}
return async function foodByBarcode(digits, { own: only = false } = {}) {
const code = gtin(digits) || inside(digits), all = { heard: true };
const food = code ? (await own(code, all)) || (only ? null : await off(code, all)) : null;
foodByBarcode.why = food ? '' : !code ? 'number' : all.heard ? 'unknown' : navigator.onLine === false ? 'offline' : 'down';
return food && Object.assign(food, (({ name, size }) => ({ title: name, size }))(cleanName(food.name, food.brand)));
};
})();
return { foodByBarcode, cleanName };
})(), ...(() => {
const research = (() => {
const TEXT = { lists: 'Checking our lists', world: 'Looking in the worldwide food list', web: 'Searching the maker\u2019s page', reading: 'Reading the ingredients', rules: 'Checking every ingredient' };
const ORDER = Object.keys(TEXT), STOP = 20000, text = x => (typeof x === 'string' ? x : '');
return function research({ barcode = '', name = '', onStep, signal, sameOriginOnly = false } = {}) {
const began = Date.now(), code = gtin(barcode), title = String(name || '').trim().slice(0, 80), stop = new AbortController();
let at = -1, over = false;
const step = id => { const i = ORDER.indexOf(id); if (over || i <= at) return; at = i; if (onStep) onStep({ id, text: TEXT[id] }); };
const gone = () => navigator.onLine === false;
async function server(more) { // lines of JSON: steps, then the result. null = no such server here, or it has reached a limit of its own
const ask = new URLSearchParams({ ...(code ? { code } : {}), ...(title ? { q: title } : {}), ...more });
const r = await fetch(`/api/look?${ask}`, { signal: stop.signal, credentials: 'omit', referrerPolicy: 'origin', cache: 'no-store' });
if (!/ndjson/.test(r.headers.get('content-type') || '')) return null;
let last = null, rest = '';
const take = more => { const all = (rest + more).split('\n'); rest = all.pop(); for (const l of all) if (l.trim()) { const d = JSON.parse(l); if (d.step) step(d.step); else last = d; } };
if (r.body && r.body.getReader) { const from = r.body.getReader(), read = new TextDecoder(); for (;;) { const { value, done } = await from.read(); if (done) break; take(read.decode(value, { stream: true })); } } else take(await r.text());
take('\n');
return last || { status: 'busy', why: 'limit' }; // a line that ends without a result
}
async function phone() { // the food list, asked by the phone: only a list that is English already can be used
step('world');
const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${/^00000\d{8}$/.test(code) ? code.slice(5) : code}.json?fields=code,lang,product_name,product_name_en,brands,ingredients_text,ingredients_text_en,ingredients_n,unknown_ingredients_n`, { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
if (r.status === 404) return {};
if (!r.ok) throw new Error('down');
const p = (await r.json()).product || {}, raw = text(p.ingredients_text_en) || (p.lang === 'en' ? text(p.ingredients_text) : '');
const unsafe = /[\u2600-\u27bf]|\bnone of our products\b|\b(?:do|does) not contain\b|\bcontains? no\b|\bfree (?:from|of)\b/i.test(raw) || (p.ingredients_n > 2 && p.unknown_ingredients_n / p.ingredients_n > 0.6), list = unsafe ? '' : raw;
return { name: text(p.product_name_en) || text(p.product_name), brand: text(p.brands).split(',')[0].trim(), ingredients: list.replace(/_/g, '').replace(/\s+/g, ' ').trim(), foreign: !list && !!p.ingredients_text };
}
async function run() {
step('lists');
if (!code && title.length < 3) return { status: 'not_found' };
if (gone()) return { status: 'offline' };
let r = null, lost = 0;
try { r = await server({}); } catch (e) { lost++; }
if (r && r.status !== 'self') return r;
if (sameOriginOnly) {
if (r) try { r = await server({ world: 'no' }); } catch (e) { lost++; }
if (r && r.status !== 'self') return r;
return lost || gone() ? { status: 'offline' } : { status: 'busy', why: 'limit' };
}
let own = null;
if (code) try { own = await phone(); } catch (e) { lost++; }
if (own && own.ingredients) return { status: 'found', ...own, whole: false, source: { label: 'Open Food Facts', url: `https://world.openfoodfacts.org/product/${code}` }, readOn: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10) };
if (r) { try { r = await server({ world: 'no' }); } catch (e) { r = null; lost++; } if (r && r.status === 'found') return r; }
if (gone() || lost > 1 || (lost && !code)) return { status: 'offline' };
return own && !own.foreign && !(r && r.status === 'busy') ? { status: 'not_found', name: own.name, brand: own.brand } : { status: 'busy', why: (r && r.why) || 'limit' };
}
return new Promise(done => {
const end = r => {
if (over) return;
const url = r.source && /^https:\/\//.test(r.source.url) ? r.source.url : '', found = r.status === 'found' && text(r.ingredients) && url;
if (found) step('rules');
over = true; clearTimeout(clock); stop.abort(); if (signal) signal.removeEventListener('abort', leave);
done({ status: found ? 'found' : r.status === 'found' ? 'not_found' : r.status, name: text(r.name), brand: text(r.brand), ingredients: found ? r.ingredients : '', whole: !!found && r.whole === true, source: found ? { label: text(r.source.label), url } : null, readOn: found ? text(r.readOn) : '', why: text(r.why), ms: Date.now() - began });
};
const leave = () => end({ status: 'cancelled' }), clock = setTimeout(() => end({ status: 'busy', why: 'time' }), STOP);
if (signal && signal.aborted) return leave();
if (signal) signal.addEventListener('abort', leave);
run().then(end, () => end({ status: gone() ? 'offline' : 'busy', why: 'limit' }));
});
};
})();
return { research };
})() });
