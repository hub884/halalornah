const WORDS = {"safe":["root beer","ginger beer","birch beer","butter ?beer","graham( crackers?| flour)?","beef[- ]?steak tomato(es)?","(chicken|hen) of the woods","sugar alcohols?","polyols?","(cetyl|stearyl|cetearyl|cetostearyl|benzyl|lanolin|behenyl|myristyl|lauryl|oleyl|polyvinyl) alcohols?","(alcohol|gelatine?|pork|meat|beef|lard)[- ]free(?![- ](of|from|range|fed)\\b)","free (of|from) ?:? ?(alcohol|gelatine?|pork|meat|beef|lard)(( ?, ?(alcohol|gelatine?|pork|meat|beef|lard))* ?,? ?(or|and|&) (alcohol|gelatine?|pork|meat|beef|lard))?","non[- ]?alcoholic( beverages?| drinks?| malt beverages?)?","0(\\.0)? ?% alcohol","(no|without|zero|contains no) (added )?(alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet)(( ?, ?(alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet))* ?,? ?(or|nor) (alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet))?","(microbial|vegetable|vegetarian|vegan|non[- ]?animal|plant|fungal|bacterial|plant[- ]based)( derived| based)? (rennet|enzymes?|lipase|coagulants?|coagulating enzymes?)","(rennet|enzymes?|lipase)(?= ?[\\(\\[](from )?(microbial|vegetables?|vegetarian|vegan|non[- ]?animal|plants?|fungal)( (rennet|enzymes?|lipase|sources?|origin|derived|based))* ?([\\)\\],;]|and\\b|or\\b))(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(animals?|calf|kid|lamb|beef|bovine|pork|porcine|pig)\\b)","enzymes? from (microbial|plant|vegetable|fungal|non[- ]?animal) sources?","lactase( enzymes?)?","enzyme[- ]?(modified|treated|hydrolyzed) (soy|soya|soybean|egg|sunflower|wheat|corn|oat|rice|stevia|isoquercitrin|potato|lecithin)( (lecithins?|protein|flour|starch|oil|yolks?|egg yolks?))?","(vegan|vegetarian|veggie|plant[- ]based|plant|meatless|meat[- ]free|imitation|mock|faux|vegetable[- ]based)[- ](bacon|beef|ham|pork|chicken|turkey|duck|lamb|meats?|sausages?|pepperoni|salami|jerky|meatballs?|meatloaf|steaks?|carnitas|briskets?|chorizo|kielbasa|bratwursts?|franks|wieners?|chicharron(es)?|lardons?|gelatine?|gel|broth|stock|hot dogs?|burgers?|patt(y|ies)|nuggets?)( bits| strips| chunks| crumbles| pieces| style)*","(soy|soya|tofu|seitan|jackfruit|pea protein)[-\\x20](bacon|beef|ham|pork|chicken|turkey|duck|lamb|meats?|sausages?|pepperoni|salami|jerky|meatballs?|meatloaf|steaks?|carnitas|briskets?|chorizo|kielbasa|bratwursts?|franks|wieners?|chicharron(es)?|lardons?|gelatine?|hot dogs?|burgers?|patt(y|ies)|nuggets?)( bits| strips| chunks| crumbles| pieces| style)*","(meatless|plant[- ]based|vegan|vegetarian|imitation) (?!(fed|raised|diet|and|or|with|plus|no|in|on|of|from)\\b)[a-z'-]{2,14} (bacon|beef|ham|pork|chicken|turkey|meat|sausage|pepperoni)( bits| strips| chunks| crumbles| pieces)*","(bacon|beef|ham|pork|chicken|turkey|meat|sausage)(?= ?[\\(\\[](plant[- ]based|vegan|vegetarian|meatless|soy[- ]based)\\b(?![- ]fed))(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(beef|pork|chicken|turkey|bacon|ham|meat|lard|animals?)\\b)","meat(less| alternatives?| substitutes?| analogues?| analogs?| replacers?| extenders?)","(coconut|nut|crab|lobster|clam|oyster) meats?","(vegetables?|veggie|mushroom|garlic|onion|seaweed|kelp|kombu|corn|tomato|miso|soybean)( (?!(and|or|beef|chicken|turkey|pork|bacon|ham|bone|meat|veal|lamb|duck|poultry|goat|mutton|ox|oxtail|animal|fish)\\b)\\w+)? (broth|stock)( concentrate| powder| base)?","(root|out of|in) ?stock","(vegetable|vegetable[- ]based|palm|coconut|soybean|soy|canola|cottonseed|partially hydrogenated vegetable|all[- ]vegetable) shortening","(vegetable|plant|vegetable[- ]based|plant[- ]based|palm|coconut|soy)[- ](glycerin|glycerine|glycerol|stearic acid|magnesium stearate|calcium stearate|mono[a-z -]*glycerides|monoglycerides|diglycerides)","(glycerin|glycerine|glycerol|stearic acid|magnesium stearate|calcium stearate|mono[a-z, &-]*glycerides|monoglycerides|diglycerides)(?= ?[\\(\\[](vegetable|plant|from (vegetables?|plants?|palm|soy)|palm|soy|soybean|coconut|kosher vegetable|100% vegetable)\\b)(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(animals?|beef|bovine|pork|porcine|pig|lard|tallow)\\b)","(soy|soya|soybean|sunflower|sunflower seed|canola|rapeseed|corn|vegetable|plant)( \\w+)? lecithins?","lecithins?(?= ?[\\(\\[,]? ?(from |an emulsifier\\) ?\\()?(soy|soya|soybeans?|sunflower|canola|rapeseed|vegetable)\\b)","bourbon vanilla( beans?| powder| flavor)?( specks?)?","(corn|baking|vegetable|coconut|cane) (starch|soda)","bone[- ]?in","boneless","beefeater","animal (crackers?|cookies?)","non[- ]?animal( derived| based| sources?| origin)?","(no|without|not from|free of|free from) animals?( products?| sources?| ingredients?)?","animal[- ]free","(product|produce) of turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","(made|produced|grown|packed|packaged|manufactured|processed|harvested) in turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","imported from turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","origin ?:? ?turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","turkey tail","hot dog (buns?|rolls?|relish)","meat tenderi[sz]ers?","poultry seasoning","duck sauce","champagne (mango(es)?|grapes?)","lamb'?s? (lettuce|quarters?)","chicken of the sea","non[- ](pork|beef|meat|gelatine?|alcohol)","(cauliflower|mushroom|portobello|tuna|salmon|swordfish|halibut|fish) steaks?","ginger ale","(mushroom|coconut|jackfruit|salmon|tuna|trout|fish|banana|mango|seitan) jerky","(cod|fish|shark) livers?( oil)?","guinea pigs?","hog ?plums?"],"words":[{"id":"gelatin","word":"Gelatin","level":1,"line":"Made from animal skin and bones. The word alone does not say which animal, or how it was slaughtered.","match":["((hydrolyzed|unflavored|edible|food grade|dried) )*((beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( ?(and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?))* )?gelatine?s?( ?[\\(\\[](from |derived from |made from |source: ?|contains )?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*( ?(,|and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*)*[\\)\\]])?","(e|ins) ?-?441","gelatinas?","grenetinas?","aspic"],"groups":"gelatin"},{"id":"kosher-gelatin","word":"Kosher gelatin","level":1,"line":"Kosher and halal are not the same thing. The word does not say which animal it is from.","match":["kosher (beef |bovine )?gelatine?","gelatine? ?[\\(\\[]kosher( certified)?( beef| bovine)?( gelatine?)?[\\)\\]]"],"groups":"kosher gelatin"},{"id":"halal-gelatin","word":"Halal gelatin","level":2,"line":"The label calls this gelatin halal. Look for the name of the certifier on the pack.","match":["(halal|zabiha|zabihah) (certified )?(beef |bovine )?gelatine?","(beef |bovine )?gelatine? ?[\\(\\[](halal|zabiha|zabihah)( certified)?( beef| bovine)?( gelatine?)?[\\)\\]]"],"groups":"gelatin"},{"id":"fish-gelatin","word":"Fish gelatin","level":2,"quiet":true,"line":"Gelatin from fish, not from a land animal.","match":["(kosher |halal )?(fish|tilapia|cod|pollock) gelatine?","gelatine? ?[\\(\\[](kosher |halal )?(from |derived from )?(fish|tilapia|cod|pollock)( skins?| gelatine?)?[\\)\\]]"],"groups":"gelatin"},{"id":"collagen","word":"Collagen","level":1,"line":"Comes from animal skin, like gelatin. Often the skin around a sausage or a meat stick.","match":["((hydrolyzed|edible) )*((beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( ?(and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?))* )?(hydrolyzed )?collagen( peptides?| casings?| protein)?( ?[\\(\\[](from |derived from |made from |source: ?|contains )?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*( ?(,|and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*)*[\\)\\]])?"],"groups":"collagen"},{"id":"animal","word":"Animal, as the source","level":1,"line":"The label says this comes from an animal. It does not say which one, or how it was slaughtered.","match":["(from |of |derived from )?animals?[- ](derived|based|sources?|origin|products?|by-?products?|ingredients?)","(from|of) animals?","animals?(?= ?[\\)\\]])","animals?(?= ?(,|and/or|and|or|&|/) ?(vegetables?|plants?|microbial|fungal|synthetic)\\b)","animals? (glycerine?|glycerol|glycerides|mono[a-z, &-]*glycerides|diglycerides|lecithin|stearates?|stearic acid|proteins?|flavou?rs?|flavou?rings?)"]},{"id":"halal-meat","word":"Halal beef, halal chicken","level":2,"line":"The label calls this meat halal. Look for the name of the certifier on the pack.","match":["(halal|zabiha|zabihah)( certified)? ((ground|dried|cooked|boneless|skinless|hand[- ]cut) )*(beef|chicken|turkey|lamb|veal|goat|meat|duck)( (fat|broth|stock|tallow|breasts?|meat|powder|sausages?|pepperoni|bacon|jerky|collagen))*"]},{"id":"pork","word":"Pork","level":1,"line":"Meat from a pig.","match":["pork( (rinds?|skins?|bell(y|ies)|livers?|loins?|shoulders?|meat|products?|stock|broth|fat|blood|gelatine?))?","(smoked |cured |uncured |deviled |diced )?ham","(smoked |cured |uncured |hardwood smoked )?bacon( bits| pieces| fat| grease)?","prosciutto","pancetta","guanciale","swine","porcine","(wild )?boar","(carne de )?(cerdo|puerco)","porc","hogs?","pigs?","gammon","speck"]},{"id":"poultry-bacon","word":"Turkey bacon, beef bacon, turkey ham","level":1,"line":"Not pork, but still meat. It is halal only when the animal was slaughtered the halal way.","match":["(turkey|beef|chicken|duck|lamb) (bacon|ham|pepperoni|sausages?|salami|pastrami)( bits| pieces)?"]},{"id":"lard","word":"Lard","level":1,"line":"Fat from a pig.","match":["(partially hydrogenated |hydrogenated |refined |deodorized )?lard( and hydrogenated lard)?","pork fat","manteca de (cerdo|puerco)","(pig|hog|swine)('?s)? (fat|lard)"],"groups":"lard"},{"id":"tallow","word":"Tallow, suet, animal fat","level":1,"line":"Fat from an animal. The question is the same as for meat: how was it slaughtered?","match":["(beef |edible beef |mutton |hydrogenated |partially hydrogenated )?tallow","(beef |mutton )?suet","(rendered |hydrogenated |mechanically separated )*(animal|beef|chicken|turkey|duck|lamb|mutton|goose) (fats?|drippings?|grease|skins?)","animal (and/or vegetable |and vegetable |or vegetable )?(shortening|oils?|fats?)","schmaltz"],"groups":"tallow"},{"id":"beef","word":"Beef","level":1,"line":"Halal only when the animal was slaughtered the halal way. A pack with a halal mark says who checked.","match":["(ground |dried |roast |corned |cooked |cured |seasoned |angus |mechanically separated |finely textured |partially defatted cooked )*(beef|veal)( (hearts?|livers?|jerky|extracts?|powder|meat|patt(y|ies)|crumbles|franks?|protein))?","briskets?","oxtails?","steaks?(?! (sauces?|seasonings?|fries|rub|spices?|cut)\\b)","hamburger (meat|patt(y|ies))","rib ?eye","sirloin","prime ribs?","short ?ribs?","filet mignon"]},{"id":"chicken","word":"Chicken, turkey, duck","level":1,"line":"Halal only when the bird was slaughtered the halal way. A pack with a halal mark says who checked.","match":["(white |dark |cooked |ground |dried |dehydrated |powdered |mechanically separated |boneless |skinless |rib meat |seasoned |diced |grilled |roasted )*(chicken|turkey|duck|poultry)( (breasts?|meat|powder|extracts?|thighs?|wings?|tenders|livers?|protein|tenderloins?|skin meat))*( with rib meat)?","(quail|goose)(?! eggs?)","pheasant","squab","foie gras","cornish hens?"]},{"id":"lamb","word":"Lamb, goat, mutton","level":1,"line":"Halal only when the animal was slaughtered the halal way.","match":["(ground )?(lamb|mutton|goat meat|venison|bison)"]},{"id":"deli","word":"Pepperoni, sausage, salami, meat","level":1,"line":"Meat, often from more than one animal. The words in the brackets after it say which.","match":["pepperoni","(italian |smoked |breakfast )?sausages?","salami","chorizo","bologna","mortadella","pastrami","hot dogs?","frankfurters?","(dried |cooked )?meats?( (extracts?|stock|broth|protein|byproducts?|by-products?))?","kielbasas?","bratwursts?","andouille","meatballs?","meatloaf","wieners?","franks","liverwurst","lardons?","chicharron(es)?","crackl(in|ing)s?","carnitas","capicola","capocollo","soppressata","chitterlings","tocino","jamon","jerky","livers?","salame","linguica","longaniza","kn[ao]c?kwursts?","braunschweiger","head ?cheese","scrapple","weiners?","coppa","nduja","tripe","(natural|sheep|animal) casings?","(spare|baby back|back) ?ribs?"]},{"id":"broth","word":"Broth, stock, bone","level":1,"line":"Cooked from meat or bones, unless the label names vegetables.","match":["((beef|chicken|turkey|pork|bone|meat|veal|lamb|duck|poultry) (and |bone )?)*(broth|stock|bouillon|consomme|demi-?glace)( concentrate| powder| base)?","(beef |animal |cow |edible )?bones?( char| phosphate| meal| marrow)?","(e|ins) ?-?542","(beef )?au jus"],"groups":"broth"},{"id":"sea-broth","word":"Fish or shellfish broth","level":2,"line":"Broth from the sea, not from meat. Schools agree on fish and differ on shellfish.","match":["(dried )?(fish|clam|shrimp|seafood|lobster|crab|oyster|anchovy|bonito|dashi|mussel) (broth|stock|bouillon|extract)( powder)?"]},{"id":"meat-flavor","word":"Beef flavor, bacon flavored","level":2,"line":"The label calls this a flavor. It does not say if real meat is in it.","match":["((natural|artificial|artificially|naturally|and|&|smoked?|roast(ed)?|grilled|imitation|type) )*(beef|bacon|ham|pork|chicken|turkey|meat|sausage|pepperoni|brisket)[- ]?((type|style|like|fat type) )?(flavou?r(ed|ing|ings|s)?|seasoning|style|tasting)( ?[\\(\\[](artificial|natural)( and artificial)?( flavou?r(ing|ings|s)?)?[\\)\\]])?"]},{"id":"alcohol","word":"Alcohol","level":1,"line":"Usually there to carry a flavor. Labels almost never say how much stays in the food.","match":["(ethyl |grain |cane |sugarcane |natural |organic |denatured |specially denatured )*alcohols?","ethanol"],"groups":"alcohol"},{"id":"wine","word":"Wine, beer, rum and other drinks","level":1,"line":"A drink with alcohol, used for its taste.","match":["((red|white|cooking|rice|port|sherry|marsala|burgundy|chablis|dry|dessert|fruit|plum) )*wines?( solids| powder| concentrate)?","beers?","(spiced |dark |light |jamaican? )*rum","brandy","cognac","bourbon( whiske?y)?","whiske?y","scotch whisky","vodka","tequila","gin","liqueurs?","sake","mirin","champagne","prosecco","sherry","marsala","stout","lager","malt liquor","amaretto","kahlua","vermouth","triple sec","hard cider","schnapps","limoncello","grappa","soju","absinthe","(merlot|chardonnay|cabernet( sauvignon)?|chianti|pinot (noir|grigio|gris)|sauvignon blanc|riesling|madeira)(?! (vinegars?|grapes?|raisins?|grape seeds?|seeds?|skins?|flour|cake)\\b)","((india )?pale |brown |nut brown |amber |cream )?ale","pils(e)?ners?","(distilled|neutral|grain|grape|neutral grain) spirits?(?! vinegar)","mezcal","cointreau","grand marnier","kirsch(wasser)?","campari","aperol"],"groups":"wine"},{"id":"free-wine","word":"Alcohol-free wine or beer","level":2,"line":"The alcohol was taken out after brewing. A trace can stay.","match":["(non[- ]?alcoholic|alcohol[- ]free|de-?alcoholi[sz]ed|alcohol[- ]removed) (red |white |cooking )?(wines?|beers?|sake|mirin)"]},{"id":"vanilla-extract","word":"Vanilla extract","level":1,"line":"The taste of vanilla beans, pulled out with alcohol.","match":["(pure |natural |organic |madagascar |bourbon |mexican |real |imitation )*vanilla( bean)? extracts?( powder)?"],"groups":"vanilla extract"},{"id":"extracts","word":"Almond, lemon, orange or mint extract","level":2,"line":"Often made with alcohol. The label does not say.","match":["(pure |natural )?(almond|lemon|orange|peppermint|mint|coffee|rum|maple|anise|hazelnut|cinnamon) extracts?"]},{"id":"drink-flavor","word":"Rum flavor, wine flavor","level":2,"line":"The label calls this a flavor. It does not say if alcohol is in it.","match":["((natural|artificial|and|&) )*(rum|bourbon|whiske?y|brandy|wine|beer|champagne|tequila|irish cream|amaretto)[- ](and (raisin|coke|cola|butter|spice|vanilla) )?flavou?r(ed|ing|ings|s)?"]},{"id":"wine-vinegar","word":"Wine vinegar","level":2,"quiet":true,"line":"Vinegar made from wine. Most scholars treat vinegar as fine. Some want to know how it was made.","match":["((red|white|balsamic|aged|rice) )*(wine|sherry|champagne|beer) vinegars?"],"groups":"wine vinegar"},{"id":"soy-sauce","word":"Brewed soy sauce","level":2,"quiet":true,"line":"Brewing makes a little alcohol by itself. Scholars differ on it.","match":["((naturally|traditionally) brewed )?(soy sauce|shoyu|tamari)( powder| solids)?"]},{"id":"cheese-enzymes","word":"Enzymes in cheese","level":1,"line":"They turn milk into cheese. They can come from an animal's stomach, from microbes or from plants, and the label does not say which.","match":["(animal |calf |lamb |kid |beef |traditional )?rennets?","(calf |animal |kid |lamb )?lipase","pepsin","(animal|calf|kid|lamb|beef|pork|porcine|bovine)[- ](derived )?enzymes?","chymosin","(rennet|enzymes?|lipase|pepsin) ?[\\(\\[](from )?(animals?|calf|kid|lamb|beef|pork|porcine|bovine)( sources?| origin| derived)?[\\)\\]]","rennin"],"groups":"enzymes"},{"id":"enzymes","word":"Enzymes in bread and other foods","level":2,"line":"Helpers that change a dough or a syrup. The label does not say where they come from.","match":["enzymes?"],"groups":"enzymes"},{"id":"carmine","word":"Carmine","level":1,"line":"A red color made from insects.","match":["carmines?( colou?r)?","carminic acid","cochineal( extract)?","natural red (no\\.? ?)?#?4","crimson lake","(e|ins) ?-?120"],"groups":"carmine"},{"id":"shellac","word":"Confectioner's glaze","level":1,"line":"A shiny coat made from the resin of an insect, usually called shellac.","match":["shellac( glaze)?","(pharmaceutical |pure food )?(confectioner['’]?s?['’]?|confectionery|confectionary|confectioners|resinous|candy|food|pharmaceutical|beetle) (food |resin )?glaze","lac resin","(e|ins) ?-?904","gum lac"],"groups":"shellac (confectioner's glaze)"},{"id":"cysteine","word":"L-cysteine","level":2,"line":"Softens dough. It can come from feathers, from hair or from a lab. The label does not say.","match":["l ?- ?cysteine( hydrochloride| hcl)?","cysteine( hydrochloride| hcl)?","(e|ins) ?-?920"],"groups":"L-cysteine"},{"id":"glycerides","word":"Mono- and diglycerides","level":2,"quiet":true,"line":"A fat that keeps things mixed. It can come from plants or animals, and the label does not say.","match":["((distilled|acetylated|ethoxylated|hydrogenated) )*mono(glycerides?)? ?[-‐–]? ?(and|&|and/or|, ?|/) ?di ?-?glycerides?( of fatty acids)?","((distilled|acetylated|ethoxylated) )*mono ?-?glycerides?","di ?-?glycerides?","datem","(e|ins) ?-?471","(e|ins) ?-?472[a-f]?"],"groups":"mono- and diglycerides"},{"id":"glycerin","word":"Glycerin","level":2,"quiet":true,"line":"Keeps food soft. It can come from plants or animals, and the label does not say.","match":["glycerine?","glycerol","(e|ins) ?-?422"],"groups":"glycerin"},{"id":"stearate","word":"Stearic acid, magnesium stearate","level":2,"quiet":true,"line":"Keeps tablets and candy from sticking. It can come from plants or animals, and the label does not say.","match":["stearic acid","(magnesium|calcium) stearate"],"groups":"stearic acid"},{"id":"polysorbate","word":"Polysorbate 60, 65, 80","level":2,"quiet":true,"line":"Keeps oil and water mixed. The fat in it can come from plants or animals, and the label does not say.","match":["polysorbates?( ?\\d\\d)?","e ?-?43[2-6]"]},{"id":"lecithin","word":"Lecithin, with no source named","level":2,"quiet":true,"line":"Keeps chocolate smooth. Mostly from soy or sunflower, but this label does not say.","match":["lecithins?"],"groups":"lecithin"},{"id":"shortening","word":"Shortening, with no source named","level":2,"quiet":true,"line":"A solid fat. It can come from plants or animals, and the label does not say.","match":["shortening"],"groups":"animal shortening"},{"id":"flavors","word":"Natural flavors","level":2,"quiet":true,"line":"A mix of flavors. US rules let the maker keep the parts private, so the label cannot settle it.","match":["natural (?:(?!and artificial)\\w+ ){0,3}flavou?r(ing|ings|s)?","natural (and|&|and/or|or) artificial (\\w+ ){0,2}flavou?r(ing|ings|s)?","natural flavou?rs?"],"groups":"natural flavors"}]};
const LETTER = /[0-9A-Za-z\u00c0-\u024f]/;
const FIRST = ['free-wine', 'vanilla-extract'];
const ORDER = ['fish-gelatin', 'kosher-gelatin', 'halal-gelatin', 'halal-meat', 'meat-flavor', 'drink-flavor', 'wine-vinegar',
'extracts', 'poultry-bacon', 'tallow', 'lard', 'sea-broth', 'broth', 'gelatin', 'collagen', 'cheese-enzymes', 'animal'];
function compile(p) {
let out = '', inside = false;
for (let i = 0; i < p.length; i++) {
const c = p[i];
if (c === '\\') { out += c + p[++i]; continue; }
if (c === '[') inside = true;
if (c === ']') inside = false;
if (c !== ' ') { out += c; continue; }
if (inside) out += '\\s';
else if (p[i + 1] === '?') { out += '\\s*'; i++; }
else out += '\\s+';
}
return new RegExp('(?:' + out + ')(?![0-9A-Za-z\\u00c0-\\u024f])', 'gi');
}
let ready = null;
function prepare() {
if (ready) return ready;
const by = {};
for (const w of WORDS.words) by[w.id] = { ...w, res: w.match.map(compile) };
const rest = WORDS.words.map(w => w.id).filter(id => !FIRST.includes(id) && !ORDER.includes(id));
return ready = { by, order: [...FIRST, null, ...ORDER, ...rest], safe: WORDS.safe.map(compile) };
}
const CHEESE = /chees|cheddar|parmes|romano|gouda|mozzarella|provolone|asiago|havarti|\bfeta\b|\bbrie\b|\bcurds?\b|cultured?\s+(?:pasteurized\s+|skim\s+|nonfat\s+|part[- ]skim\s+)*(?:milk|cream)|milk[^()]{0,60}\bcultures?\b/i;
function inCheese(t, at) {
let depth = 0, j = at;
while (j > 0 && at - j < 260) {
const c = t[--j];
if (c === ')' || c === ']') depth++;
else if (c === '(' || c === '[') { if (!depth) return CHEESE.test(t.slice(j, at)) || CHEESE.test(t.slice(Math.max(0, j - 34), j)); depth--; }
}
return CHEESE.test(t.slice(Math.max(0, at - 90), at));
}
const NOTE = /(may\s+(?:also\s+|still\s+)?contain|might\s+contain)|facilit(?:y|ies)|equipment|\b(?:same|shared)\s+(?:production\s+)?(?:lines?|machines?|machinery|kitchens?|plant|fryers?|oil)|in\s+an?\s+(?:plant|factory|bakery|kitchen|building)\s+(?:that|which|where|with)|also\s+(?:process|handle|pack|make|produce)\w*/gi;
const GOES_ON = /(?:[,:&\/([-]|\b(?:and|or|also|that|which|with|in|on|of|an?|the|contains?|process(?:es)?|handles?|uses?|makes?|packs?))\s*$/i;
function noteSpans(t) {
const out = [];
NOTE.lastIndex = 0;
for (let m; (m = NOTE.exec(t));) {
const s = m.index + m[0].length;
let e = s, depth = 0;
for (; e < t.length; e++) {
const c = t[e];
if (c === '(' || c === '[') depth++;
else if ((c === ')' || c === ']') && --depth < 0) break;
else if (/[ic]/i.test(c) && !LETTER.test(t[e - 1]) && /^(?:ingredients?|contains)\s*:/i.test(t.slice(e, e + 16))) break; // the next statement begins
else if (c === ';' || (c === '.' && !(/\d/.test(t[e - 1]) && /\d/.test(t[e + 1] || '')))) break;
else if (c === '\n') { // a printed line can end in the middle of the sentence
const next = t.slice(e + 1, e + 40);
if (/^\s*(?:ingredients?|contains?|made (?:of|with|from))\b/i.test(next) || !(GOES_ON.test(t.slice(Math.max(0, e - 14), e)) || /^\s*(?:and\b|or\b|,|&)/i.test(next))) break;
}
}
const before = t.slice(0, m.index), open = (before.match(/[([]/g) || []).length > (before.match(/[)\]]/g) || []).length;
out.push({ s, e, may: !!m[1], part: open || /^\s*:?\s*(?:one|any|some)\b[^.;]{0,16}\bof\b/i.test(t.slice(s, s + 40)) });
}
return out;
}
function bracket(t, at) {
const m = /^\s*[([]/.exec(t.slice(at, at + 8));
if (!m) return '';
let depth = 0, j = at + m[0].length;
const s = j;
for (; j < t.length; j++) {
if (t[j] === '(' || t[j] === '[') depth++;
else if ((t[j] === ')' || t[j] === ']') && --depth < 0) break;
}
return t.slice(s, j);
}
const PIG = /\b(?:pork|porcine|pigs?|swine)\b/i, COW = /\b(?:beef|bovine|cows?|cattle|calf)\b/i, BIRD = /\b(?:chicken|poultry)\b/i, FISH = /\b(?:fish|tilapia|cod|pollock)\b/i;
function named(f, line) {
if (/gelatin$|^collagen$/.test(f.id)) {
const pig = PIG.test(f.text), cow = COW.test(f.text), kosher = f.id === 'kosher-gelatin' ? ' Kosher and halal are not the same thing.' : '';
if (pig) return cow || BIRD.test(f.text) ? 'From a pig or another animal.' : 'From a pig.';
if (cow) return `From a cow.${kosher || ' The label does not say how it was slaughtered.'}`;
if (BIRD.test(f.text)) return 'From chicken. The label does not say how it was slaughtered.';
if (FISH.test(f.text)) return 'From fish.';
}
if (f.id === 'cheese-enzymes') {
if (PIG.test(f.text)) return 'From a pig, the label says.';
if (/\b(?:animals?|calf|kid|lamb|beef|bovine)\b/i.test(f.text)) return 'They turn milk into cheese. The label says these come from an animal.';
}
return line;
}
function scanText(t) {
const { by, order, safe } = prepare(), taken = [], found = [];
const free = (s, e) => !taken.some(x => s < x[1] && e > x[0]);
const run = (re, keep) => {
re.lastIndex = 0;
for (let m; (m = re.exec(t));) {
const s = m.index, e = s + m[0].length;
if (e === s) { re.lastIndex++; continue; }
if ((s && LETTER.test(t[s - 1])) || !free(s, e) || (/[.,]/.test(t[s - 1] || '') && /\d/.test(t[s]) && /\d/.test(t[s - 2] || ''))) { re.lastIndex = s + 1; continue; } // 5.0% is not 0%
taken.push([s, e]);
if (keep) found.push({ s, e, id: keep });
}
};
for (const id of order) {
if (id === null) safe.forEach(re => run(re));
else by[id].res.forEach(re => run(re, id));
}
const spans = noteSpans(t);
return found.filter(f => {
if (f.id === 'enzymes' && inCheese(t, f.s)) f.id = 'cheese-enzymes';
if (f.id === 'shortening' && /\b(?:oils?|vegetables?|palm|soy|soybean|canola|cottonseed|lard|tallow|fats?|animals?)\b/i.test(bracket(t, f.e).replace(/\bcontains?\b[^,;]*/gi, ''))) return false; // the bracket says what it is made of
const w = by[f.id], note = spans.filter(x => f.s >= x.s && f.s < x.e).pop();
f.text = t.slice(f.s, f.e);
f.level = w.level; f.quiet = !!w.quiet; f.word = w.word; f.line = named(f, w.line);
if (note) {
f.level = 2; f.quiet = !note.may; f.factory = true;
f.line = note.may ? note.part ? 'The label says this may be in it.' : 'The label says it may contain this. It is not listed as an ingredient.' : 'Named in a note about the factory or the machines, not as an ingredient.';
}
return true;
});
}
const HIDDEN = /[\u00ad\u200b\u200c\u200d\u2060\ufeff]/; // signs nobody sees, copied along from a web page
const base = c => { const x = c.normalize('NFD')[0]; return x.length === 1 ? x : c; }; // g\u00e9latine reads like gelatine; one letter stays one letter
function findWords(text) {
text = String(text || '');
const plain = text.replace(/[\u2018\u2019]/g, "'").replace(/[\u2010\u2011\u2012\u2013\u2014\u2212]/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/[\u00c0-\u024f]/g, base);
const found = scanText(plain);
if (/[A-Za-z]-\s*\n\s*[A-Za-z]/.test(plain) || HIDDEN.test(plain)) {
let joined = ''; const map = [];
for (let i = 0; i < plain.length; i++) {
const m = HIDDEN.test(plain[i]) ? [plain[i]] : /^-\s*\n\s*(?=[A-Za-z])/.exec(plain.slice(i, i + 40));
if (m && (i || HIDDEN.test(plain[i]))) { i += m[0].length - 1; continue; }
map.push(i); joined += plain[i];
}
for (const f of scanText(joined)) {
const s = map[f.s], e = map[f.e - 1] + 1;
if (!found.some(x => s < x.e && e > x.s)) found.push({ ...f, s, e });
}
}
found.sort((a, b) => a.s - b.s);
for (const f of found) f.text = text.slice(f.s, f.e);
return found;
}
function explain(found) {
const seen = new Map();
for (const f of found) {
const k = f.id + (f.factory ? '!' : '');
if (!seen.has(k)) seen.set(k, f);
}
const rank = f => (f.level === 1 ? 0 : f.quiet ? 2 : 1);
return [...seen.values()].sort((a, b) => rank(a) - rank(b) || a.s - b.s);
}
const wordCount = WORDS.words.length;
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
function markUp(text, found) {
let out = '', at = 0;
for (const f of found) {
out += esc(text.slice(at, f.s)) + (f.level === 1 ? '<mark>' : '<mark class="look">') + esc(text.slice(f.s, f.e)) + '</mark>';
at = f.e;
}
return out + esc(text.slice(at));
}
const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
.replace(/&/g, ' and ').replace(/\bn['\u2019]? /g, 'and ').replace(/['\u2019.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function distance(a, b, max) {
if (Math.abs(a.length - b.length) > max) return max + 1;
let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
for (let i = 1; i <= a.length; i++) {
const c = [i]; let low = i;
for (let j = 1; j <= b.length; j++) {
const cost = a[i - 1] === b[j - 1] ? 0 : 1;
let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
c[j] = v; if (v < low) low = v;
}
if (low > max) return max + 1;
p2 = p; p = c;
}
return p[b.length];
}
const forms = w => [...new Set([w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y')])].filter(x => x === w || x.length > 2);
const same = (a, b) => { if (a === b) return true; const f = forms(b); return forms(a).some(x => f.includes(x)); };
const KIND = new Set(`ale american apple bacon ball bar base based bbq bean bear beef beer berry biscuit black blue boneless bread brown brownie burger butter cajun cake candy cane caramel
cereal cheddar cheese cherry chicken chili chip chocolate christmas chunk cider cinnamon cocoa coconut coffee cola cookie corn cracker cream creamy creme crispy crunchy crust cup cupcake
dark dessert diet dinner dip donut dough doughnut drink dry egg energy extract extreme fish flavor flavored float frappe free french fresh fried fries frosted frosting frozen fruit fruity fudge
gelatin ginger ginseng glazed grape green guacamole gum gummi gummy ham hard hazelnut honey hot ice icing instant jalapeno jam jelly jerky juice juicy ketchup kombucha korean lemon lemonade lime lollipop
mac macaroni malt malted mango marinade marshmallow marshmellow mayo meat milk mini mint mix mixed mocha mustard nacho noodle nugget nut oat oatmeal onion orange original pancake pasta patties pbj peach peanut peelable
pepperoni peppermint pickle pie piece pineapple pistachio pizza plain plant popcorn popsicle pork potato pouch powder pretzel protein pudding pumpkin punch pure ramen raspberry raw red refrigerated regular rice ring
roasted roll salad salt salted salty sandwich sauce sausage seasoning shake shell slice slush smoked smoothie snack snake soda soup sour soy sparkling speculoos spicy spread steak stick straw strawberry sugar sweet
syrup tea teriyaki toast tomato tortilla treat truffle tube turkey twist vanilla vegan veggie waffle water watermelon white wing worm wrapped yellow yogurt and with no`.split(/\s+/).flatMap(forms));
const OTHER = new Set(['whopper']); // the whole name of something else: that burger is not our candy, Whoppers
const kind = w => w.every(x => /^\d+$/.test(x) || forms(x).some(y => KIND.has(y)));
function makeSearch(index) {
const items = index.products.map(([slug, name, brand, answer, shelf, nicks, pic, bars, marks]) => {
const codes = bars.map(c => c.slice(0, 13)), loose = bars.filter(c => c[13]).map(c => c.slice(0, 13)); // ? = nobody compared that pack yet
const n = plain(name), b = plain(brand), k = nicks.map(plain);
const tokens = [...new Set([...n.split(' '), ...b.split(' '), ...k.join(' ').split(' ')])].filter(Boolean);
return { slug, name, brand, answer, shelf, pic, codes, loose, marks: marks.map ? marks : [], say: marks.map ? '' : marks, n, b, k, tokens, own: [...new Set([...n.split(' '), ...b.split(' ')])], many: tokens.map(forms), tight: [n, ...k].map(s => s.replace(/ /g, '')),
starts: [n, ...k].flatMap(s => s.split(' ').map((_, i, a) => a.slice(i).join(''))) }; // the name without spaces, from each of its words on
});
const FILL = new Set('is are the a an it do does can could i you we muslims muslim eat drink have halal haram nah or not ok okay safe for to in of my this'.split(' '));
const ask = query => {
const all = plain(query).split(' ').filter(Boolean), w = all.filter((x, i) => !FILL.has(x) || (i === all.length - 1 && all.length === 1));
return w.length ? w : all;
};
const CLEAN = 5.5; // a word matched without a typo; exactly this: ours is only the start of the typed one (gold, goldfish)
const typos = len => (len < 4 ? 0 : len < 7 ? 1 : 2);
function wordScore(q, it, last, taken = []) {
let best = 0;
const mine = forms(q);
for (const [i, t] of it.tokens.entries()) {
let s = 0;
if (t === q) s = 10;
else if (t.startsWith(q)) s = last || q.length > 2 ? 9 - Math.min(3, (t.length - q.length) / 4) : 0;
else if (it.many[i].some(x => mine.includes(x))) s = 8.5;
else if (taken.includes(t)) s = 0; // juicy juice: juicy is there, juice is not
else if (q.length > 4 && q.startsWith(t) && t.length > 3 && t.length >= q.length * .7) s = CLEAN;
else {
const max = typos(q.length);
if (max && (t[0] === q[0] || t[1] === q[1])) {
const d = Math.min(distance(q, t, max), t.length > q.length ? distance(q, t.slice(0, q.length), max) + .4 : 9);
if (d <= max && (d < 2 || t[0] === q[0])) s = 5.4 - 1.5 * d; // Mission is not Nissin
}
}
if (s > best) best = s;
}
return best;
}
function find(query, limit = 20) {
const words = ask(query), q = words.join(' ');
if (!q) return [];
const tight = q.replace(/ /g, ''), out = [];
for (const it of items) {
let s = 0;
if (it.n === q || it.k.includes(q)) s = 200;
else if (it.n.startsWith(q)) s = 150;
else if (it.k.some(k => k.startsWith(q))) s = 135;
else if (it.b.startsWith(q)) s = 130;
else if (tight.length > 2 && it.tight.some(t => t.startsWith(tight))) s = 120;
let sum = 0, all = true, fit = s > 0 ? 2 : 0; // 2: all that was typed is there, 1: only the start of a word, 0: with a typo
const taken = words.filter(w => it.tokens.includes(w)), v = words.map((w, i) => wordScore(w, it, i === words.length - 1, taken));
for (const x of v) { if (!x) all = false; sum += x; }
if (!fit) fit = v.every(x => x > CLEAN) ? 2 : v.every(x => x >= CLEAN) ? 1 : 0;
if (all) s = Math.max(s, 60 + 4 * sum / words.length);
if (!s && tight.length > 3) {
if (it.starts.some(t => t.startsWith(tight))) { s = 70; fit = 2; }
else if (it.tight.some(t => t.includes(tight))) { s = 66; fit = 1; } // corn, popcorn
else if (!taken.length) { // takis bbq is no slip for Takis Blue Heat: one word is right, the other is another word
const max = typos(tight.length);
for (const t of it.tight) { const d = distance(tight, t.slice(0, tight.length + (t.length > tight.length ? 0 : 1)), max); if (d <= max) s = Math.max(s, 58 - 8 * d); }
}
}
if (s) out.push([s, it, fit]);
}
out.sort((a, b) => b[0] - a[0] || a[1].n.length - b[1].n.length || (a[1].n < b[1].n ? -1 : 1));
const top = out.length ? out[0][0] : 0, best = Math.max(...out.map(x => x[2]));
return out.filter(x => (x[0] >= top - 95 || x[0] >= 80) && x[2] === best).slice(0, limit).map(x => x[1]).reduce((r, it) => (r.push(it), r), Object.assign([], { close: best < 2 })); // close: nothing here has all that was typed
}
function meant(query) {
const all = find(query, 40), one = all.length === 1 && !all.close ? all[0] : null, q = ask(query).join(' '), t = q.replace(/ /g, '');
const named = all.filter(it => it.n === plain(query) || `${it.b} ${it.n}` === q || ask(it.name).join(' ') === q || it.tight[0] === t);
if (named.length === 1) return named[0];
if (!one || OTHER.has(q)) return null;
const w = ask(query), name = ask(one.name), brand = one.b.split(' ');
const maker = ask(one.brand.replace(/\(.*?\)/g, ''));
if (w.length < maker.length && w.every(x => maker.some(y => same(x, y)))) return null; // only a piece of the brand
if (kind(w) && !one.n.startsWith(q) && !maker.every(x => w.some(y => same(x, y)))) return null; // Cup Noodles and Sour Punch are names
const bare = plain(one.name.replace(/\(.*?\)/g, '')).split(' ').filter((x, i) => x !== brand[i] && !/^(original|classic)$/.test(x));
let own = 0; // the brand typed in front of the name
while (own < brand.length && w[own] && same(w[own], brand[own])) own++;
return one.tight.some(x => same(x, t)) || name.some((_, i) => same(name.slice(0, i + 1).join(''), t))
|| (w.every(x => name.some(y => same(x, y))) && w.some(x => same(x, name[0])))
|| (bare.length === w.length - own && bare.every((x, i) => same(x, w[own + i]))) ? one : null;
}
function guess(query, found, done) {
if (!found.length) return 0;
if (found.close) return 2;
if (found.length > 1 || meant(query)) return 0;
const it = found[0], w = ask(query), q = w.join(' '), t = q.replace(/ /g, '');
const last = w[w.length - 1], vague = kind(w.slice(0, -1)) && [...KIND].some(x => x.startsWith(last)); // so far only a kind of food: potato ch
const starts = x => x.startsWith(q) || x.replace(/ /g, '').startsWith(t), begins = starts(it.n) || (!vague && [`${it.b} ${it.n}`, ...it.k].some(starts));
const whole = it.tokens.some(x => same(x, last));
return done || (whole && !begins) ? 2 : whole || !begins ? 1 : 0;
}
function whole(it, query) {
const w = ask(query), t = w.join('');
const joined = s => s.split(' ').some((_, i, a) => a.some((_, j) => j >= i && same(a.slice(i, j + 1).join(''), t))); // koolaid, Kool-Aid
return w.every(x => it.tokens.some(y => same(x, y))) || [it.n, `${it.b} ${it.n}`, ...it.k].some(joined);
}
function near(query, limit = 4) {
const words = ask(query).filter(w => w.length > 2), out = [];
const has = (it, w) => it.own.some(t => same(t, w));
const rare = words.map(w => { const n = items.filter(it => has(it, w)).length; return n ? Math.log(items.length / n) : 0; });
for (const it of items) {
const brand = it.b.split(' ');
let s = 0;
words.forEach((w, i) => { if (has(it, w)) s += rare[i] * (brand.some(b => same(b, w)) ? 2.5 : 1); });
if (s > 2.5) out.push([s, it]);
}
return out.sort((a, b) => b[0] - a[0] || a[1].n.length - b[1].n.length).slice(0, limit).map(x => x[1]);
}
return { items, signs: index.signs || [], find, meant, guess, whole, near, ask, byCode: code => items.find(it => it.codes.includes(code)), bySlug: slug => items.find(it => it.slug === slug) };
}
const checks = d => {
let sum = 0;
for (let i = d.length - 2, w = 3; i >= 0; i--, w = 4 - w) sum += d[i] * w;
return (10 - sum % 10) % 10 === +d[d.length - 1];
};
function wide(s) { // the short number on small packs (UPC-E, 8 digits) written out in full
const d = s.slice(1, 7), l = d[5];
return s[0] + (l < '3' ? d.slice(0, 2) + l + '0000' + d.slice(2, 5) : l === '3' ? d.slice(0, 3) + '00000' + d.slice(3, 5)
: l === '4' ? d.slice(0, 4) + '00000' + d[4] : d.slice(0, 5) + '0000' + l) + s[7];
}
function gtin(text) { // '' when it cannot be a product number
let d = String(text || '').replace(/[\s-]/g, '');
if (!/^\d+$/.test(d)) return '';
if (d.length === 14 && d[0] === '0') d = d.slice(1);
if (d.length === 8) {
if (d[0] < '2' && checks(wide(d))) return wide(d).padStart(13, '0');
return checks(d) ? d.padStart(13, '0') : '';
}
return (d.length === 12 || d.length === 13) && checks(d) ? d.padStart(13, '0') : '';
}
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
const foodByBarcode = (() => {
const OWN = null; // null, or { dir, shards } once our own files exist: see own()
const FIELDS = 'code,product_name,product_name_en,brands,ingredients_text,ingredients_text_en,last_modified_t';
const TIME = 6000;
const tidy = s => String(s || '').replace(/\s+/g, ' ').trim();
const day = t => (t > 0 ? new Date(t * 1000).toISOString().slice(0, 10) : '');
async function get(url) { // a list that does not come within the time limit does not come at all
const stop = new AbortController(), clock = setTimeout(() => stop.abort(), TIME);
try {
const r = await fetch(url, { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
return r.ok ? await r.json() : null;
} catch (e) { return null; } finally { clearTimeout(clock); }
}
async function own(code) { // foods/<shard>.json = { "<13 digits>": [name, brand, ingredients, date] }
if (!OWN) return null;
const root = document.querySelector('script[data-root]').dataset.root;
const all = await get(new URL(`${root}${OWN.dir}/${Number(code.slice(0, 12)) % OWN.shards}.json`, location.href).href);
const x = all && all[code];
return x ? { name: x[0], brand: x[1], ingredients: x[2], source: 'usda', date: x[3] || '' } : null;
}
async function off(code) {
const ask = /^00000\d{8}$/.test(code) ? code.slice(5) : code; // the short number on small packs is stored short
const d = await get(`https://world.openfoodfacts.org/api/v2/product/${ask}.json?fields=${FIELDS}`), p = d && d.product;
if (!p) return null;
const name = tidy(p.product_name_en || p.product_name), brand = tidy(String(p.brands || '').split(',')[0]);
const list = String(p.ingredients_text_en || p.ingredients_text || '').replace(/_/g, '').replace(/[ \t]+/g, ' ').trim();
return name || brand || list ? { name, brand, ingredients: list, source: 'off', date: day(p.last_modified_t) } : null;
}
return async function foodByBarcode(digits) {
const code = gtin(digits);
return code ? (await own(code)) || off(code) : null;
};
})();
const SITE = {"FINAL_ADDRESS": true, "email": "thehalalornah@vaultra.us", "PRO_YEAR_PRICE": "$29.99", "PRO_MONTH_PRICE": "$4.99", "PRO_YEAR_URL": "", "PRO_MONTH_URL": "", "PRO_CODES": [], "FREE_A_DAY": 3, "SUPPORT_EMAIL": "thehalalornah@vaultra.us", "RING": {"caps": {" ": 200, "!": 300, "\"": 454, "#": 598, "$": 555, "%": 973, "&": 760, "'": 252, "(": 363, ")": 363, "*": 407, "+": 641, ",": 306, "-": 333, ".": 306, "/": 300, "0": 593, "1": 594, "2": 594, "3": 594, "4": 595, "5": 593, "6": 594, "7": 594, "8": 594, "9": 593, ":": 335, ";": 335, "<": 641, "=": 641, ">": 641, "?": 613, "@": 1000, "A": 723, "B": 720, "C": 732, "D": 738, "E": 682, "F": 620, "G": 802, "H": 752, "I": 299, "J": 601, "K": 722, "L": 589, "M": 869, "N": 752, "O": 792, "P": 680, "Q": 792, "R": 729, "S": 678, "T": 639, "U": 745, "V": 692, "W": 963, "X": 704, "Y": 697, "Z": 651, "[": 349, "\\": 300, "]": 349, "^": 641, "_": 517, "`": 226, "a": 578, "b": 607, "c": 570, "d": 607, "e": 582, "f": 323, "g": 606, "h": 600, "i": 265, "j": 263, "k": 567, "l": 265, "m": 888, "n": 600, "o": 612, "p": 607, "q": 607, "r": 378, "s": 555, "t": 339, "u": 599, "v": 545, "w": 794, "x": 570, "y": 545, "z": 518, "{": 393, "|": 252, "}": 393, "~": 641}, "halal": [3001, 688, 5], "haram": [3472, 688, 5], "depends": [5777, 688, 9], "likely": [3472, 1250, 15]}};
const SAY = { halal: 'HALAL', haram: 'HARAM', likely: 'MOST LIKELY HARAM', depends: 'IT DEPENDS' };
const set = document.querySelector('script[data-root]').dataset;
const ROOT = new URL(set.root, location.href).href;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const at = p => new URL(p, ROOT).href;
const main = () => document.getElementById('main');
const UA = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(UA);
const INSIDE = /Instagram/i.test(UA) ? 'Instagram' : /BytedanceWebview|musical_ly|Trill|TikTok|aweme/i.test(UA) ? 'TikTok' : /FBAN|FBAV/.test(UA) ? 'Facebook' : '';
const INSTALLED = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const sayDay = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const store = { // named, because other pages can live on the same address
get(k, d) { try { return JSON.parse(localStorage.getItem(`halal-or-nah ${k}`)) ?? d; } catch (e) { return d; } },
set(k, v) { try { localStorage.setItem(`halal-or-nah ${k}`, JSON.stringify(v)); } catch (e) { /* private window: the cookie still holds it */ } },
};
$$('link[rel~=icon], link[rel=apple-touch-icon], link[rel=manifest], .dock a').forEach(l => { l.href = l.href; });
const GO = { halal: 'halal', haram: 'haram', likely: 'likely', depends: 'depends', HALAL: 'halal', HARAM: 'haram', MOST_LIKELY_HARAM: 'likely', IT_DEPENDS: 'depends' };
const tag = a => `<span class="tag ${a}">${SAY[a]}</span>`;
const nm = s => esc(s).replace(/[\w-]+/g, x => (x.length < 13 && /\w-\w/.test(x) ? `<span class="nb">${x}</span>` : x)); // Filet-O-Fish stays in one piece
let rings = {}; // slug: [how many ingredients, which one decides it]
function mini(a, [n, i] = [0, 0], inside = '') {
n = Math.min(n, 40) || 12;
const deg = i < n ? Math.round(3600 * i / n) / 10 : 0, turn = deg ? ` transform="rotate(${deg} 36 36)"` : '';
const ticks = a ? `<circle class="t" cx="36" cy="36" r="31" pathLength="${n}" stroke-dasharray=".12 .88" stroke-dashoffset=".06"/>` : '';
const line = a === 'depends' ? `<path class="q" d="M10 36a26 26 0 0 1 52 0"${turn}/><path class="o" d="M62 36a26 26 0 0 1-52 0"${turn}/>`
: a === 'haram' || a === 'likely' ? `<path class="l" d="M45.6 11.8a26 26 0 1 1-19.2 0"${turn}/>` : `<circle class="${a ? 'o' : 'l'}" cx="36" cy="36" r="26"/>`;
return `<span class="mini${a ? ` is-${a}` : ''}"><svg viewBox="0 0 72 72" aria-hidden="true">${ticks}${line}${a && a !== 'halal' ? `<path class="g" d="M36 7.5V-.5"${turn}/><path class="h" d="M36 7.5V-.5"${turn}/>` : ''}</svg>${inside}</span>`;
}
function row(it, o = {}) {
const r = o.root ?? ROOT, pic = it.pic ? `<img class="pic${/\.webp$/.test(it.pic) ? '' : ' flat'}" src="${r}${it.pic}" alt="" width="48" height="48" loading="lazy" decoding="async">` : `<span class="pic letter" aria-hidden="true">${esc(it.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 1).toUpperCase())}</span>`;
const brand = it.brand.split(' (')[0];
const maker = it.name.toLowerCase().includes(brand.toLowerCase()) ? '' : esc(brand);
const open = o.code && it.loose && it.loose.includes(o.code); // this very pack: nobody compared its list with ours yet
const quiet = o.tag === false || open; // no answer beside a guess
const sub = o.sub ?? (quiet ? maker : it.answer === 'halal' ? '' : esc(it.say || '') || it.marks.map(esc).join(', '));
const said = [o.tag === false ? '' : open ? '<span class="tag pack">Check this pack</span>' : tag(it.answer), sub ? `<i>${sub}</i>` : ''].filter(Boolean).join(' ');
return `<li${o.cls ? ` class="${o.cls}"` : ''}><a class="row" href="${r}is/${it.slug}/${open ? `?n=${o.code}` : ''}">${mini(quiet ? '' : it.answer, rings[it.slug], pic)}<span class="txt"><b>${nm(it.name)}</b>${said ? `<span class="ans">${said}</span>` : ''}</span></a>${o.after || ''}</li>`;
}
let heard;
function said(text, label, act) {
$$('.said').forEach(x => (x.closest('.gone') || x).remove());
const t = document.createElement('div');
t.className = 'said';
t.innerHTML = `<p>${esc(text)}</p>${label ? `<button type="button">${esc(label)}</button>` : ''}`;
if (label) $('button', t).onclick = () => { t.remove(); act(); };
$('#heard').textContent = text;
clearTimeout(heard);
heard = setTimeout(() => { $('#heard').textContent = ''; }, 4000);
return t;
}
async function copy(text) {
const a = document.createElement('textarea'), was = document.activeElement;
a.value = text; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
document.body.append(a); a.select(); a.setSelectionRange(0, text.length);
let ok = false;
try { ok = document.execCommand('copy'); } catch (e) { /* try the newer way */ }
a.remove();
if (was && was.focus) was.focus({ preventScroll: true });
if (ok) return true;
try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
}
async function share(d, under) {
if (navigator.share) {
try { await navigator.share(d); return; } catch (e) { if (e.name === 'AbortError') return; }
}
const say = t => (typeof under === 'function' ? under(t) : under.after(t));
say(said(await copy([d.text, d.url].filter(Boolean).join('\n')) ? 'Copied. Paste it anywhere.' : 'Sharing did not work here.'));
}
let finder = null, asked = null;
const useList = d => { rings = Object.fromEntries(d.products.map(x => [x[0], x[9]])); return finder = makeSearch(d); };
function index() {
if (!asked) {
const mine = asked = fetch(at(set.index)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
.then(d => (asked === mine ? useList(d) : asked));
mine.catch(() => { if (asked === mine) asked = null; });
}
return asked;
}
let pages = null, stale = false, leaving = [];
const keyOf = u => (u.origin + u.pathname).startsWith(ROOT) ? (u.origin + u.pathname).slice(ROOT.length).replace(/index\.html$/, '') : null;
const onLeave = f => leaving.push(f);
function leave() { leaving.splice(0).forEach(f => f()); closeSheet(); $('#heard').textContent = ''; }
function draw(p, o = {}) {
leave();
const box = document.createElement('template');
box.innerHTML = `<main id="main" class="${p.c}" data-kind="${p.k}"${p.a} tabindex="-1">${p.m}</main>`;
window.ended(box.content); // certificates that have run out, a pack nobody compared yet: see shell.html
main().replaceWith(box.content);
document.title = p.t;
$$('.dock a').forEach(a => (a.dataset.tab === p.b ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (window.lateFont) { document.fonts.add(window.lateFont); window.lateFont = null; }
enter(o);
if (o.keep) return;
if (o.find && $('#q')) { /* the field has it already */ }
else { const h = $('h1', main()); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
scrollTo(0, o.y || 0);
}
let notes = null, noteTimer;
function note(o) { notes = { ...notes, ...o }; clearTimeout(noteTimer); noteTimer = setTimeout(keepNotes, 250); }
function keepNotes() {
clearTimeout(noteTimer);
if (notes) try { history.replaceState({ ...history.state, ...notes }, ''); } catch (e) { /* only the way back forgets */ }
notes = null;
}
addEventListener('pagehide', keepNotes);
function go(url, o = {}) {
const u = new URL(url, location.href), p = pages && pages[keyOf(u)];
keepNotes();
if (!p || stale) { if (o.replace) location.replace(u.href); else location.href = u.href; return; }
history.scrollRestoration = 'manual';
const st = { y: 0, in: o.replace ? history.state && history.state.in : 1 }; // in: there is a screen of ours to go back to
try { history[o.replace ? 'replaceState' : 'pushState'](st, '', u.href); } catch (e) { location.href = u.href; return; }
draw(p, o);
}
addEventListener('popstate', e => {
clearTimeout(noteTimer); notes = null; // they belong to the screen that was just left
if (sheetGone) { sheetGone = false; return; } // it was closed with its button, the page stays as it is
if ($('#sheet').open) return closeSheet(); // Back closes the explanation first, then leaves the page
const p = pages && pages[keyOf(location)];
if (!p || stale) return location.reload();
draw(p, { y: e.state && e.state.y, back: true });
});
addEventListener('scroll', () => note({ y: scrollY }), { passive: true });
document.addEventListener('click', e => {
const a = e.target.closest('a[href]');
if (a && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
if (a.dataset.says) { e.preventDefault(); return sheet(a.dataset.says, a); }
if (a.dataset.send) return sendVia(a, e);
if ('back' in a.dataset && history.state && history.state.in) { e.preventDefault(); return history.back(); }
const hash = a.getAttribute('href')[0] === '#';
if (hash) { // jump without touching the address
const to = document.getElementById(a.getAttribute('href').slice(1));
if (!to) return;
e.preventDefault();
to.scrollIntoView({ block: 'start' });
const h = to.matches('main') ? to : $('h2', to) || to;
h.tabIndex = -1; h.focus({ preventScroll: true });
return;
}
if (a.target || a.hasAttribute('download')) return;
const k = keyOf(a);
if (k !== null && pages && pages[k] && !stale) {
e.preventDefault();
carried = a.dataset.carry || ''; // never in the address: that would tell our host what somebody typed
go(a.href, { find: a.hasAttribute('data-find'), tapped: true, scan: a.matches('.dock [data-tab=scan]') || k === 'scan/', replace: a.href === location.href });
}
return;
}
const m = e.target.closest('.print mark, .marked dt mark');
if (m) { // a marked word opens what we know about it
const same = $$('.marked dt', m.closest('.label')).find(x => x.textContent.trim().toLowerCase() === m.textContent.replace(/\s+/g, ' ').trim().toLowerCase());
const link = same && $('a[data-says]', same.parentNode);
if (link) return sheet(link.dataset.says, link);
if (same) return same.scrollIntoView({ block: 'center' });
}
const b = e.target.closest('button');
if (!b) return;
if (b.dataset.save !== undefined) toggleSave(b);
else if (b.dataset.share !== undefined) shareAnswer();
});
const short = slug => {
let h = 2166136261;
for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
return (h >>> 0).toString(36).padStart(5, '0').slice(-5);
};
const ticket = x => short(x.s) + (x.c ? `-${x.c}` : ''); // with the number of a pack nobody has compared yet
const cookiePath = new URL(ROOT).pathname;
const cookieIds = () => ((document.cookie.match(/(?:^|; )saved=([^;]*)/) || [])[1] || '').split('.').filter(Boolean);
let saved = [].concat(store.get('saved', [])).filter((x, i, a) => x && x.s && a.findIndex(y => y && y.s === x.s) === i);
function keepSaved() {
store.set('saved', saved);
document.cookie = `saved=${saved.slice(0, 600).map(ticket).join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
}
async function mergeSaved() { // an app fresh on the home screen gets the cookie and nothing else
const ids = cookieIds().map(x => x.split('-')).filter(([id]) => !saved.some(x => short(x.s) === id));
if (!ids.length) return false;
const f = await index();
let n = 0;
for (const [id, c] of ids) {
const it = f.items.find(x => short(x.slug) === id);
if (it && !isSaved(it.slug)) { saved.push({ s: it.slug, n: it.name, a: it.answer, d: today(), ...(c && { c }) }); n++; }
}
if (n) store.set('saved', saved);
return n > 0;
}
const isSaved = slug => saved.some(x => x.s === slug);
const packCode = () => ($('.forpack') ? gtin(new URLSearchParams(location.search).get('n') || '') : ''); // the number of the pack in the hand, while nobody has compared its list
function paintSave() {
const b = $('[data-save]');
if (!b) return;
const on = isSaved(b.dataset.save);
b.setAttribute('aria-pressed', on);
$('span', b).textContent = on ? 'Saved' : 'Save';
}
function brief(t) { // it stands over the dock and goes by itself, unless somebody is on its button
$('.keepit').append(t);
const end = () => (t.contains(document.activeElement) ? setTimeout(end, 2000) : t.remove());
setTimeout(end, 7000);
}
function toggleSave(b) {
const m = main().dataset, slug = b.dataset.save;
if (isSaved(slug)) {
const old = saved.slice();
saved = saved.filter(x => x.s !== slug); keepSaved(); paintSave();
brief(said('Removed from your list.', 'Undo', () => { saved = old; keepSaved(); paintSave(); b.focus(); }));
} else {
const c = packCode();
saved.unshift({ s: slug, n: m.name, a: m.answer, d: today(), ...(c && { c }) });
keepSaved(); paintSave(); useful();
savedSay().then(t => { if (b.isConnected && isSaved(slug)) brief(said(t, 'Your shelf', () => go(at('saved/')))); });
}
}
async function copyIsHere() { // the copy that opens without internet: is it really on this phone?
try {
const r = await navigator.serviceWorker.getRegistration(ROOT);
if (!r || !r.active) return false;
for (const k of await caches.keys()) if (/^halal-or-nah [0-9a-f]{10}$/.test(k)) {
const u = (await (await caches.open(k)).keys()).map(x => x.url);
if (u.includes(at('shell.html')) && u.some(x => x.startsWith(at('a/all.')))) return true;
}
} catch (e) { /* a browser without it */ }
return false;
}
const savedSay = async () => `Saved on this phone.${await copyIsHere() ? ' Opens without internet too.' : ''}`;
function shareAnswer() {
const m = main().dataset, c = packCode();
share({ title: `Is ${m.name} halal?`, text: m.tell + (c ? ' This is for the pack we read. Compare your pack\u2019s list with it.' : ''), url: at(`is/${m.slug}/${c ? `?n=${c}` : ''}`) }, brief);
}
let prompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
function useful() { store.set('used', store.get('used', 0) + 1); }
function homeScreenLine(el) {
if (!SITE.FINAL_ADDRESS || INSTALLED || INSIDE || store.get('used', 0) < 2 || !el) return;
if (prompt) {
el.innerHTML = 'You can keep this on your home screen. <button class="btn" type="button">Add it</button>';
$('button', el).onclick = async () => { prompt.prompt(); await prompt.userChoice; prompt = null; el.hidden = true; };
} else if (IOS) el.textContent = 'Keep this on your home screen: tap Share, then Add to Home Screen, then Open as Web App.';
else if (ANDROID) el.textContent = 'Keep this on your home screen: open the browser menu and tap Add to Home screen.';
else return;
el.hidden = false;
}
let says = null, sheetFrom = null, sheetGone = false;
function closeSheet() { const d = $('#sheet'); if (d.open) d.close(); }
async function sheet(key, from) {
const d = $('#sheet');
sheetFrom = from;
try { says = says || await fetch(at(set.says)).then(r => { if (!r.ok) throw 0; return r.json(); }); }
catch (e) { return go(from.href); }
const x = says[key];
if (d.open || !from.isConnected) return; // tapped twice, or the page has changed meanwhile
if (!x) return go(from.href);
d.innerHTML = `<div class="sheet-in"><h2 id="sheet-h" tabindex="-1"><mark>${esc(key.replace(/ \(.*/, ''))}</mark></h2><p>${esc(x[0])}</p>${x[1] ? `<p><strong>Can come from:</strong> ${esc(x[1])}</p>` : ''}
<h3>What halal groups say</h3><ul class="says">${x[2].map(([n, t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a> ${esc(t)}</li>`).join('')}</ul></div>
<div class="sheet-end"><button class="btn main wide" type="button">Close</button></div>`;
$('.sheet-end button', d).onclick = () => d.close();
if (d.showModal) d.showModal(); else return go(from.href);
keepNotes();
if (!(history.state && history.state.sheet)) try { history.pushState({ ...history.state, sheet: 1 }, ''); } catch (e) { /* then Back leaves the page at once */ }
$('#sheet-h').focus();
$('.sheet-in', d).scrollTop = 0;
}
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') e.target.close(); });
$('#sheet').addEventListener('close', () => {
if (history.state && history.state.sheet) { sheetGone = true; setTimeout(() => { sheetGone = false; }, 900); history.back(); }
if (sheetFrom && sheetFrom.isConnected) sheetFrom.focus({ preventScroll: true });
});
function home(o) {
const q = $('#q'), hits = $('#hits'), say = $('#qsay'), clear = $('.clear'), form = $('.find');
const rest = [$('.rest')], cam = lens(o);
const asks = new URLSearchParams(location.search);
function search(on) { // the ring makes room for the list, the field goes to the top
if (main().classList.contains('searching') === on) return;
main().classList.toggle('searching', on);
$$('.dock a').forEach(a => (a.dataset.tab === (on ? 'check' : 'scan') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (on) { cam.end(); scrollTo(0, 0); }
}
q.addEventListener('focus', () => {
if (main().classList.contains('searching')) return;
keepNotes();
try { history.pushState({ y: 0 }, '', at('?find')); } catch (e) { /* then Back leaves the page */ }
search(true);
});
let timer, word = null;
const links = () => $$('a.row, a.btn', hits);
async function run(done) { // done: Enter was pressed, nothing more is coming
const text = q.value.trim(), on = !!text;
clear.hidden = !q.value;
rest.forEach(x => { if (x) x.hidden = on; });
hits.hidden = !on;
note({ q: q.value });
word = null;
if (!on) { hits.innerHTML = ''; say.textContent = ''; return; }
if (text.length > 70 || text.split(',').length > 3) { // a whole label landed here
clearTimeout(timer);
hits.innerHTML = `<div class="none"><p>${say.textContent = 'This looks like a whole label. We can mark the words that matter in it.'}</p><div class="btns"><a class="btn main" data-whole href="${ROOT}label/">Read this label</a></div></div>`;
$('[data-whole]', hits).onclick = () => { try { sessionStorage.setItem('halal-or-nah label', q.value.trim()); } catch (e) { /* then it is pasted once more */ } };
return;
}
if (!finder) {
hits.innerHTML = '<p class="soft">Getting the list</p>';
try { await index(); } catch (e) {
hits.innerHTML = '<p>The list did not load. Check your signal.</p><div class="btns"><button class="btn main" type="button">Try again</button></div>';
$('button', hits).onclick = () => run();
return;
}
if (q.value.trim() !== text) return;
}
if (/^[\d\s-]{6,}$/.test(text)) return number(text);
let found = finder.find(text, 40), guess = finder.guess(text, found, done), close = found.length ? [] : finder.near(text);
if (done && !guess && found.length > 1 && !finder.meant(text)) { // nothing more is coming, so a piece of a word is no hit: gum, gummies
const real = found.filter(it => finder.whole(it, text));
if (real.length < 2) guess = 2;
if (real.length) { close = found.filter(it => !real.includes(it)).slice(0, 8); found = real; }
}
const first = found[0];
const only = it => row(it, { tag: false }); // no answer beside a guess: it is one tap away, on the page of the product it belongs to
word = text.length > 2 ? wordHit(text) : null;
hits.innerHTML = (word ? `<ul class="rows"><li><a class="row" href="${ROOT}words/?word=${word.id}"><span class="txt"><b><mark${word.level === 1 ? '' : ' class="look"'}>${esc(word.word)}</mark></b><i>${esc(word.line)}</i></span></a></li></ul>` : '')
+ (guess > 1 ? `<p class="which" tabindex="-1">Did you mean ${found.length === 1 ? 'this one' : 'one of these'}?</p>` : '')
+ (first ? `<ul class="rows">${found.map(guess ? only : it => row(it)).join('')}</ul>` : '')
+ (!first || guess > 1 ? nothing(text, found.length)
: found.length < 7 ? `<p class="other">Another flavor or size can have another list. <a href="${ROOT}scan/">Scan it</a></p>` : '')
+ (close.length ? `<section class="part"><h2>Close ones we have checked</h2><ul class="rows">${close.map(only).join('')}</ul></section>` : '');
clearTimeout(timer);
timer = setTimeout(() => {
say.textContent = guess > 1 ? `Did you mean ${found.length === 1 ? first.name : `one of these ${found.length}`}? If not, we have not checked ${text} yet.`
: first ? `${found.length} ${found.length === 1 ? 'product' : 'products'}. First: ${first.name}${guess ? '' : `, ${SAY[first.answer].toLowerCase()}`}.` : `We have not checked ${text} yet. Scan it, paste its label or ask us.${close.length ? ` ${close.length} close ones are listed.` : ''}`;
}, 700);
}
const nothing = (text, some) => `<div class="none"><p>${some ? 'If not, we' : 'We'} haven\u2019t checked <strong>${esc(text)}</strong> yet.</p><div class="btns"><a class="btn${some ? '' : ' main'}" href="${ROOT}scan/">Scan the barcode</a><a class="btn" href="${ROOT}label/" data-carry="${esc(text.slice(0, 60))}">Type its list</a><a class="btn" href="${ROOT}ask/?name=${encodeURIComponent(text.slice(0, 60))}">Ask us</a></div></div>`;
function number(text) {
const code = gtin(text), it = code && finder.byCode(code);
if (it) { hits.innerHTML = `<ul class="rows">${row(it, { code })}</ul>`; say.textContent = it.loose.includes(code) ? `${it.name}. Check this pack: we have not compared its list with ours.` : `${it.name}, ${SAY[it.answer].toLowerCase()}.`; }
else if (code) { hits.innerHTML = `<div class="none"><p>We haven\u2019t checked this barcode yet.</p><div class="btns"><a class="btn main wide" data-number href="${ROOT}code/?n=${code}">See what its label lists</a></div></div>`; say.textContent = 'We have not checked this barcode yet.'; }
else {
const n = text.replace(/\D/g, '').length;
hits.innerHTML = `<p class="soft">${n < 8 || (n > 8 && n < 12) ? `That is ${n} numbers. Packs have 12 or 13, small ones 8. Type the small ones at both ends too.` : 'One of these numbers is off. Compare them with the pack once more.'}</p>`;
say.textContent = '';
}
}
form.onsubmit = async e => { // Enter opens an answer only when there is no doubt which one is meant
e.preventDefault();
await run(true);
if ($('[data-whole]', hits)) return $('[data-whole]', hits).click();
if (!finder) return;
const text = q.value.trim(), rows = $$(':scope > .rows a.row', hits), it = finder.meant(text);
const a = /^[\d\s-]{6,}$/.test(text) ? rows[0] || $('[data-number]', hits) : it ? rows.find(r => keyOf(r) === `is/${it.slug}/`) : word ? rows[0] : null;
if (a) return a.click();
q.blur(); // the keyboard goes away, the list stays
if (!rows.length) return;
clearTimeout(timer);
if (!$('.which', hits)) hits.insertAdjacentHTML('afterbegin', '<p class="which" tabindex="-1">Which one are you holding?</p>');
$('.which', hits).focus({ preventScroll: true });
};
q.oninput = () => run();
clear.onclick = () => { q.value = ''; run(); q.focus(); };
form.onkeydown = e => {
const l = links(), i = l.indexOf(document.activeElement);
if (e.key === 'ArrowDown' && l.length) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
else if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); if (i) l[i - 1].focus(); else q.focus(); }
else if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; run(); q.focus(); }
};
const start = (o.back || o.first) && history.state && history.state.q || asks.get('q') || (o.first ? q.value : '');
if (start) { q.value = start; search(true); run(); }
else if (o.find || asks.has('find')) { search(true); if (o.find || o.first) q.focus(); }
else if (o.scan) cam.begin();
else cam.again();
homeScreenLine($('#home-tip'));
}
function wordHit(text) {
const f = findWords(text);
return f.length && f[0].text.length >= text.trim().length - 1 ? f[0] : null;
}
function answer() {
paintSave();
useful();
const m = main(); // the ring takes shape once, then it stands
m.classList.add('fresh');
const t = setTimeout(() => m.classList.remove('fresh'), 2400);
onLeave(() => clearTimeout(t));
}
let scanModule = null;
const loadScan = () => scanModule || (scanModule = import(at(set.scan)).catch(e => { scanModule = null; throw e; }));
const OUTSIDE = INSIDE && `The camera does not open inside ${INSIDE}. To scan, open this page in ${IOS ? 'Safari' : 'Chrome'}: tap the three dots at the top, then open in browser. Typing the number works right here.`;
let camera = false; // it has been allowed on this page already
const ASKING = 'Allow the camera if your phone asks. The picture never leaves it.';
function lens(o) {
const box = $('.lens'), video = $('video', box), say = $('#scan-say'), start = $('[data-start]', box), light = $('[data-light]', box), stop = $('[data-stop]', box), photo = $('#photo');
const READY = 'Tap the ring, then point at a barcode.';
let s = null, on = false, asking = 0, gone = false, tilt;
const state = (name, text) => { box.dataset.state = name; if (text) say.textContent = text; };
const found = r => {
if (gone) return;
if (navigator.vibrate) navigator.vibrate(40);
if (box.dataset.state === 'on') { state('found'); video.pause(); setTimeout(open, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240, r.code13); } // the ring closes on the bars for a moment
else open(r.code13);
};
const open = async code => {
if (gone) return;
end();
try { await index(); } catch (e) { /* the next screen says so */ }
const it = finder && finder.byCode(code);
go(at(it ? `is/${it.slug}/${it.loose.includes(code) ? `?n=${code}` : ''}` : `code/?n=${code}`), { scanned: true });
};
const end = () => {
on = false; clearTimeout(tilt);
if (s) s.stop();
s = null; light.hidden = stop.hidden = true; light.setAttribute('aria-pressed', false);
if (box.dataset.state !== 'off' && box.dataset.state !== 'found') state('idle', READY);
};
onLeave(() => { gone = true; end(); });
const AGAIN = 'The camera stays off. Tap the ring to be asked again, or type the number below.';
const HELP = {
denied: () => {
if (INSIDE) return OUTSIDE;
const quick = performance.now() - asking < 450; // no thumb is that fast: the phone did not ask
if (IOS && !quick) return AGAIN;
if (IOS && INSTALLED) return 'Close the app completely, open it again, then tap the ring.';
if (/CriOS|FxiOS|EdgiOS/.test(UA)) return 'The camera is off for this browser. Open the Settings of your iPhone, find this browser and turn Camera on. Or type the number below.';
if (IOS) return 'The camera is off for this page. In Safari, tap the button left of the address, then Website Settings, then Camera, then Allow. Or type the number below.';
if (ANDROID) return 'The camera is off for this page. Tap the button left of the address, then Permissions, then Camera. Or type the number below.';
return 'The camera is off for this page. Allow it beside the address, or type the number below.';
},
'no-camera': () => 'We found no camera here. Type the number under the bars, or use a photo.',
busy: () => 'Another app is using the camera. Close it and try again, or type the number below.',
insecure: () => 'The camera only works on the secure address. Type the number below.',
unsupported: () => OUTSIDE || 'This browser cannot use the camera here. Type the number below, or use a photo.',
};
async function begin() {
if (on || gone) return;
on = true;
state('asking', ASKING);
let m;
try { m = await loadScan(); } catch (e) {
on = false;
state('off', navigator.onLine === false ? 'No signal, and the scanner is not on this phone yet. Type the number below.' : 'The scanner did not load. Try again, or type the number below.');
return;
}
if (gone || !on) return;
const h = await m.startScanner({
video,
onCode: found,
onState: x => {
if (gone) return;
if (x === 'asking') { asking = performance.now(); state('asking', ASKING); }
else if (x === 'running') {
camera = true;
state('on', 'Point at the barcode'); stop.hidden = false; if (s) light.hidden = !s.hasTorch;
clearTimeout(tilt); // light on a shiny bag is what stops it most often
tilt = setTimeout(() => { if (on && !gone) say.textContent = 'Tilt the pack a little so the light doesn\u2019t hit the bars.'; }, 6000);
}
else if (x === 'stopped') { if (!on && box.dataset.state !== 'off') state('idle'); }
else if (HELP[x]) {
end(); state('off', HELP[x]());
if (x === 'denied' && !IOS && !INSIDE) try { navigator.permissions.query({ name: 'camera' }).then(p => { if (p.state === 'prompt' && box.dataset.state === 'off' && !gone) say.textContent = AGAIN; }, () => {}); } catch (e) { /* the longer way is there */ }
if (INSIDE && ANDROID) { const a = $('[data-outside]', box); a.href = `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`; a.hidden = false; }
}
},
});
if (gone || !on) { h.stop(); return; }
s = h;
light.hidden = !(box.dataset.state === 'on' && s.hasTorch);
}
start.onclick = begin;
stop.onclick = () => { end(); start.focus(); };
light.onclick = () => { const v = light.getAttribute('aria-pressed') !== 'true'; light.setAttribute('aria-pressed', v); if (s) s.torch(v); };
photo.onchange = async () => {
const f = photo.files[0];
photo.value = '';
if (!f) return;
end(); state('idle', 'Reading the photo.');
try {
const m = await loadScan(), r = await m.decodeFile(f);
if (r) return found(r);
state('off', 'No barcode found in that photo. Get close, so the bars fill the picture, and keep it sharp.');
} catch (e) { state('off', 'We could not open that photo. Try another one, or type the number below.'); }
};
loadScan().catch(() => {});
return { begin, end, again: () => { // it opens by itself wherever the camera has been allowed before
if (camera) return begin();
try { navigator.permissions.query({ name: 'camera' }).then(p => { if (p.state === 'granted' && !gone && !on && !main().classList.contains('searching')) begin(); }, () => {}); } catch (e) { /* then with a tap */ }
} };
}
const FREE = SITE.FREE_A_DAY || 3;
const phoneDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const longDay = d => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const proCookie = () => { const m = document.cookie.match(/(?:^|; )pro=(\d{4}-\d\d-\d\d)~([0-9a-f.]*)/); return m ? { until: m[1], used: m[2].split('.').filter(Boolean) } : null; };
const proKept = () => { const a = store.get('pro', null), b = proCookie(); return !a || (b && b.until > a.until) ? b : a; }; // an app new on the home screen gets the cookies and nothing else
const pro = () => { const p = proKept(); return p && p.until >= phoneDay() ? p : null; };
const spent = () => { const u = store.get('auto', null); return u && u.day === phoneDay() ? u.keys : []; };
const mayAnswer = key => !!pro() || spent().includes(key) || spent().length < FREE;
function count(key) { // the same product again on the same day costs nothing
if (pro() || spent().includes(key)) return;
store.set('auto', { day: phoneDay(), keys: [...spent(), key] });
}
const keyOfText = t => 'list ' + short(t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
const utf = t => new TextEncoder().encode(t), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async t => hex(await crypto.subtle.digest('SHA-256', utf(t)));
const slow = async t => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: utf('halalornah'), iterations: 200000 }, await crypto.subtle.importKey('raw', utf(t), 'PBKDF2', false, ['deriveBits']), 256)).slice(0, 16);
async function useCode(typed) {
const raw = String(typed).toUpperCase().replace(/[^A-Z0-9]/g, ''), code = raw.replace(/O/g, '0').replace(/[IL]/g, '1');
if (!code) return { wrong: 'Type the code from your email.' };
let key, hand;
try { key = await slow(code); hand = await sha(`halalornah:${raw}`); }
catch (e) { return { wrong: 'This browser cannot check a code. Open the page in Safari or Chrome.' }; }
const old = proKept(), used = (old && old.used) || [];
if (used.includes(key)) return old.until >= phoneDay() ? { until: old.until } : { wrong: `This code ran until ${longDay(old.until)}.` };
const own = (SITE.PRO_CODES || []).find(x => x.hash && x.hash.length > 15 && (hand.startsWith(x.hash) || key === x.hash)); // handed out by hand
let days = own ? own.days : 0;
if (!days) {
let all;
try {
const r = await fetch(at('codes.json'), { cache: 'no-store' });
if (!r.ok) throw new Error(r.status);
all = await r.json();
if (all.v !== 2) throw new Error(all.v);
} catch (e) { return { wrong: 'Connect once so we can check your code.', offline: true }; }
const plan = code.length === 11 && all.plans[code[0]];
if (plan && plan.hashes.includes(key)) days = plan.days;
}
if (!days) return { wrong: 'We don\u2019t know this code. Compare it with your email once more, or write to us:', help: true };
const d = old && old.until > phoneDay() ? new Date(`${old.until}T12:00`) : new Date(); // a second code adds its days to what is left
d.setDate(d.getDate() + days);
const p = { until: phoneDay(d), used: [...used, key] };
store.set('pro', p);
document.cookie = `pro=${p.until}~${p.used.join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
return { until: p.until };
}
const SHAPE = SITE.RING, TAU = Math.PI * 2;
const NOT_FOOD = /^\s*(?:contains?\s*:|(?:may|might) (?:also )?contain|contains (?:milk|soy|wheat|eggs?|peanuts?|tree nuts?|almonds?|coconut)\b(?! ?fat| ?powder| ?solids| ?oil)|allergen|manufactured|made (?:in|on)|produced|processed (?:in|on)|packaged|packed|distributed|\*)/i;
const OPEN = /(?:\bless(?: of)?|% of|\bfollowing(?: ingredients)?|\beach of)\s*:?\s*$/i; // "2% or less of (salt, sugar)": these brackets hold more ingredients
function parts(text) { // where each ingredient begins and ends: commas outside of brackets
const split = deep => {
const out = [];
let depth = 0, s = 0, note = false, nest = [];
for (let i = 0; i <= text.length; i++) {
const c = text[i];
if (c && '([{'.includes(c)) { nest.push(OPEN.test(text.slice(s, i)) ? 0 : 1); depth += nest[nest.length - 1]; }
else if (c && ')]}'.includes(c)) depth -= nest.pop() || 0;
const stop = i === text.length || ('.;'.includes(c) && !(deep && depth) && !(text[i + 1] || '').trim());
if (stop || ((deep || !depth) && ',;'.includes(c) && !(c === ',' && /\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')))) {
note = note || NOT_FOOD.test(text.slice(s, i));
if (!note && /[A-Za-z]/.test(text.slice(s, i))) out.push([s, i]);
note = note && !stop; s = i + 1;
}
}
return out;
};
const got = split(false);
return got.length > 3 || text.split(',').length < 4 ? got : split(true);
}
const spot = (a, r) => `${(195 + Math.sin(a) * r).toFixed(1)} ${(221 - Math.cos(a) * r).toFixed(1)}`;
const arc = (a, b, r) => `M${spot(a, r)}A${r} ${r} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 1 : 0} ${spot(b, r)}`;
const tickAt = (a, l) => `M${spot(a, 156)}L${spot(a, 156 + l)}`;
const capsule = (a, l) => `<rect x="192.3" y="${(221 - 156 - l).toFixed(1)}" width="5.4" height="${l}" rx="2.7" transform="rotate(${(a * 360 / TAU).toFixed(1)} 195 221)"/>`; // a tick that is only an outline
function lead(a, word) {
word = word.toUpperCase();
const wide = z => [...word].reduce((n, c) => n + (SHAPE.caps[c] || 700), 0) / 1000 * z, size = Math.min(21, 21 * 344 / Math.max(1, wide(21))), w = wide(size) + 1;
const x = 195 + Math.sin(a) * 192, y = 221 - Math.cos(a) * 192, up = Math.cos(a) >= 0, right = Math.sin(a) >= -.001, level = up ? Math.min(33, y) : 433;
let turn = up && Math.abs(Math.cos(a)) > .02 ? x + Math.abs(y - level) * Math.abs(Math.tan(a)) * (right ? 1 : -1) : x, s, end; // below the ring it drops straight down
turn = right ? Math.min(turn, 370) : Math.max(turn, 20);
if (turn + 4 + w <= 374) { s = turn + 4; end = s + w; } else if (up) { s = 374 - w; end = 374; } else s = end = turn - 4 - w;
const f = v => v.toFixed(1), d = up && s < turn - 4 ? `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}M${f(s)} ${f(level)}H${f(Math.max(end, turn))}` : `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}H${f(end)}`;
return `<path class="lead" pathLength="1" d="${d}"/><text x="${f(s)}" y="${f(level - 8)}" font-size="${f(size)}">${esc(word)}</text>`;
}
function outline(a, n, hits, word) {
const at0 = n && hits.length ? TAU * hits[0] / n : 0, both = (x, y) => arc(x, y, 154) + arc(x, y, 147);
let quiet = '', lit = '';
const groups = Array(Math.min(8, n)).fill('');
for (let i = 0; i < n; i++) if (!hits.includes(i)) groups[Math.floor(i * groups.length / n)] += tickAt(TAU * i / n, 25 - 17.5 * (i / n) ** .62);
const ticks = `<g class="ticks">${groups.map((d, k) => (d ? `<path style="--n:${k}" d="${d}"/>` : '')).join('')}</g>`;
if (a === 'halal') lit = `<circle class="thin" cx="195" cy="221" r="154"/><circle class="thin" cx="195" cy="221" r="147"/>${ticks}`;
else if (a === 'depends') { quiet = `<path class="dash" d="${arc(at0 - TAU / 4, at0 + TAU / 4, 150.5)}"/>${ticks}`; lit = `<path class="thin" d="${both(at0 + TAU / 4, at0 + TAU * .75)}"/>`; }
else quiet = `<path class="thin" d="${both(at0 + .15, at0 + TAU - .15)}"/>${ticks}`;
if (a !== 'halal') lit += hits.slice(0, 5).map((i, k) => capsule(TAU * i / n, k ? 25 : 31)).join('') + (word && hits.length ? lead(at0, word) : '');
return `<svg class="ring" viewBox="0 0 390 440" aria-hidden="true">${quiet}</svg><svg class="ring lit" viewBox="0 0 390 440" aria-hidden="true">${lit}</svg>`;
}
const letters = a => `<svg class="letters" viewBox="0 0 ${SHAPE[a][0]} ${SHAPE[a][1]}" aria-hidden="true">${Array.from({ length: SHAPE[a][2] }, (_, i) => `<use href="#w-${a}-${i}" style="--n:${i}"/>`).join('')}</svg>`;
function barsOf(code) { // the bars of this very number, drawn from its digits
const L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' '), P = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ');
const R = x => x.replace(/./g, b => 1 - b), G = x => [...R(x)].reverse().join(''), d = [...code].map(Number);
const bits = '101' + d.slice(1, 7).map((x, i) => (P[d[0]][i] === 'L' ? L[x] : G(L[x]))).join('') + '01010' + d.slice(7).map(x => R(L[x])).join('') + '101';
let out = '';
for (const m of bits.matchAll(/1+/g)) out += `M${m.index} 0h${m[0].length}v60h-${m[0].length}Z`;
return `<svg class="bars" viewBox="0 0 95 60" preserveAspectRatio="none" fill="currentColor" aria-hidden="true"><path d="${out}"/></svg>`;
}
const BRAND = () => `<div class="brandline"><a href="${ROOT}" aria-label="Halal or Nah, start page"><svg class="mark" viewBox="${$('#m-name').getAttribute('viewBox')}" fill="currentColor" aria-hidden="true"><use href="#m-name"/></svg></a></div>`;
const plainCode = n => n.replace(/^0+(?=\d{12}$)/, '');
const KEEP = new Set('BBQ USA US UK EU XL XXL XXXL PB MSG DHA NY LA OJ KFC GF TV II III IV RXBAR A&W'.split(' ')), LITTLE = new Set('a an and as at by de du et for from in la of on or the to with y'.split(' '));
function calmName(t) {
const signs = { amp: '&', quot: '"', apos: '\u2019', '#39': '\u2019', '#039': '\u2019', nbsp: ' ', lt: '<', gt: '>', reg: '', trade: '' };
const s = String(t || '').replace(/&(#?\w+);/g, (x, k) => signs[k.toLowerCase()] ?? x).replace(/[\u00ae\u2122\u00a9\u2120]|\((?:r|tm|sm)\)/gi, ' ').replace(/['\u2018\u00b4`]/g, '\u2019').replace(/\s+([,.;:!?)])/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,;:.|*-]+|[\s,;:|*-]+$/g, '');
const words = s.split(' '), loud = w => /\p{Lu}/u.test(w) && !/\p{Ll}/u.test(w), many = w => (w.match(/\p{L}/gu) || []).length;
const shouting = words.some(w => loud(w) && !/\d/.test(w) && many(w) > 3 && !KEEP.has(w)), quiet = !/\p{Lu}/u.test(s);
const nice = (w, i) => {
const bare = w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '');
if (/^\d[\d.]*(?:oz|g|kg|ml|l|lb|lbs|ct|pk|cl)\.?$/i.test(bare)) return w.toLowerCase();
if (KEEP.has(bare) || /\d/.test(bare) || !(quiet || (shouting && loud(w)))) return w;
const low = w.toLowerCase();
return i && LITTLE.has(low) ? low : low.replace(/(^|[-&/(."\u201c])(\p{L})/gu, (x, a, b) => a + b.toUpperCase()).replace(/^O\u2019\p{L}/u, x => x.toUpperCase());
};
const out = words.map(nice).join(' ').replace(/^\p{Ll}[\p{Ll}\u2019-]*(?= |$)/u, x => x[0].toUpperCase() + x.slice(1));
return out.length > 90 ? `${out.slice(0, 90).replace(/\s+\S*$/, '')}\u2026` : out;
}
const CREDIT = '<p class="small credit">Contains information from <a href="https://world.openfoodfacts.org/" target="_blank" rel="noopener">Open Food Facts</a>, which is made available here under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License (ODbL)</a>.</p>';
function lightUp(text, hits) { // the text as it came, the deciding words lit
let out = '', at0 = 0;
for (const h of [...hits].sort((a, b) => a.start - b.start)) if (h.start >= at0) { out += `${esc(text.slice(at0, h.start))}<mark>${esc(text.slice(h.start, h.end))}</mark>`; at0 = h.end; }
return out + esc(text.slice(at0));
}
const NOT_OURS = 'Automatic answer. We haven\u2019t checked this one ourselves yet.';
const askUrl = o => `${ROOT}ask/?${o.code ? `code=${o.code}` : 'paste=1'}${o.name ? `&name=${encodeURIComponent(o.name.slice(0, 80))}` : ''}`;
function autoScreen(o, r) {
const a = GO[r.answer], where = parts(o.text), hits = [], word = r.deciders[0] ? r.deciders[0].word : '';
for (const d of r.deciders) { const k = where.findIndex(([s, e]) => s <= d.start && d.start < e); if (k > -1 && !hits.includes(k)) hits.push(k); }
const m = main();
m.className = `answer auto is-${a} fresh`;
$$('.dock a').forEach(x => x.removeAttribute('aria-current'));
setTimeout(() => m.classList.remove('fresh'), 2400);
const title = o.name || (o.code ? `Barcode ${plainCode(o.code)}` : 'Your list');
document.title = `${title}: automatic answer | Halal or Nah`;
const day = o.date ? new Date(`${o.date}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const from = o.source === 'off' ? `Typed in by people at Open Food Facts.${day ? ` Last changed there on ${day}.` : ''}` : o.source === 'usda' ? `From the public food list of the US government${day ? `, ${day}` : ''}.` : 'The list you gave us, read on this phone.';
const size = o.text.length > 1000 ? ' xlong' : o.text.length > 560 ? ' long' : '';
const seen = new Set(), why = r.deciders.filter(d => { const k = d.word.toLowerCase(); return !seen.has(k) && seen.add(k); });
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<div class="stage">${outline(a, where.length, hits, word)}<div class="mid">${o.code ? `${barsOf(o.code)}<b>${plainCode(o.code)}</b>` : `<strong>${where.length}</strong><b>${where.length === 1 ? 'ingredient' : 'ingredients'} read</b>`}</div></div>
<h1 class="title" tabindex="-1"><span class="word">${letters(a)}<span class="vh">${SAY[a]}: </span></span><span class="name">${esc(title)}</span></h1></div></header>
<div class="wrap body"><p class="why">${esc(r.line)}</p><p class="unchecked">${NOT_OURS}</p>
<div class="btns onward"><a class="btn" href="${askUrl(o)}">Ask us to check it</a>${o.code ? '' : '<button class="btn" type="button" data-again>Change the list</button>'}</div>
${why.length ? `<section class="part asked"><h2>What decides it</h2><dl class="marked">${why.map(d => `<div><dt><mark>${esc(d.word)}</mark></dt><dd>${esc(d.why)}</dd></div>`).join('')}</dl></section>` : ''}
<section class="label" aria-labelledby="label-h"><header><h2 id="label-h">Ingredients</h2><p>Not read by us</p></header><p class="print${size}">${lightUp(o.text, r.deciders)}</p><div class="source"><p>${from} Your pack may differ. Trust your pack.</p>${o.source === 'off' ? `<a href="https://world.openfoodfacts.org/product/${o.code}" target="_blank" rel="noopener">See this entry</a>` : ''}</div></section>
<p class="truth">This is a label check, not a halal certificate.</p>
${o.code ? `<p class="after"><a class="btn wide" href="${ROOT}label/?n=${o.code}"${o.name ? ` data-carry="${esc(o.name)}"` : ''}>My pack lists something else</a></p>` : ''}${left()}${o.source === 'off' ? CREDIT : ''}</div>`;
clearDock(m);
$('h1', m).focus({ preventScroll: true });
scrollTo(0, 0);
if (o.again) $('[data-again]', m).onclick = o.again;
}
function clearDock(m) {
const row = $('.onward', m), stage = $('.stage', m), top = $('.dock').getBoundingClientRect().top - 12, r = row.getBoundingClientRect();
if (r.bottom <= top || r.top > innerHeight - 12) return;
const h = stage.offsetHeight - (r.bottom - top);
if (h >= 236) { stage.style.width = `${Math.floor(h * 390 / 440)}px`; stage.style.minWidth = 0; } else row.style.marginTop = `${Math.ceil(innerHeight - 12 - r.top + 16)}px`;
}
function left() { // how many of the free ones are left today
if (pro()) return '';
const n = FREE - spent().length;
return `<p class="free">${n > 0 ? `${n} automatic ${n === 1 ? 'answer' : 'answers'} left today.` : 'That was the last automatic answer for today.'} <a href="${ROOT}pro/">See Pro</a></p>`;
}
async function code() {
const m = main(), n = gtin(new URLSearchParams(location.search).get('n') || '');
if (!n) return go(at('?find'), { replace: true, find: true });
let gone = false;
onLeave(() => { gone = true; });
const wait = () => {
m.className = 'answer auto looking';
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<div class="stage"><svg class="ring" viewBox="0 0 390 440" aria-hidden="true"><circle class="thin" cx="195" cy="221" r="151"/><circle class="sweep" cx="195" cy="221" r="166" pathLength="48" stroke-dasharray=".16 .84"/></svg><div class="mid">${barsOf(n)}<b>${plainCode(n)}</b></div></div><h1 class="title" tabindex="-1"><span class="name">Looking up its ingredients</span></h1><div class="later" hidden><p>This takes longer than usual.</p><button class="btn" type="button" data-list>Type or scan the list</button></div></div></header>`;
$('h1', m).focus({ preventScroll: true });
};
const type = (head, text, o = {}) => { // no answer: what is known, and the box for the list
m.className = 'page typed';
m.innerHTML = `<header class="top"><div class="wrap">${BRAND()}<h1 tabindex="-1">${head}</h1><p class="lead">${text}</p></div></header><div class="wrap body">${o.again ? '<div class="btns acts0"><button class="btn" type="button" data-look>Try again</button></div>' : ''}${LIST_FORM}
<section class="part"><h2>Barcode ${plainCode(n)}</h2><div class="btns stack"><a class="btn wide" href="${askUrl({ code: n, name: o.name })}">Ask us to check it</a><a class="btn wide" data-find href="${ROOT}?find">Search by name</a></div></section>${similar(o.name)}${o.name && o.source === 'off' ? CREDIT : ''}</div>`;
listForm({ code: n, name: o.name, front: o.front });
if (o.again) $('[data-look]', m).onclick = o.again;
$('h1', m).focus({ preventScroll: true });
};
const similar = name => {
if (!finder || !name) return '';
const s = finder.find(name, 3).filter(it => plain(name).includes(it.tokens[0]));
return s.length ? `<section class="part"><h2>Similar ones we have checked</h2><p>Another flavor or size can have another list.</p><ul class="rows">${s.map(it => row(it, { tag: false })).join('')}</ul></section>` : '';
};
wait();
try { await index(); } catch (e) { /* offline and never loaded: carry on */ }
if (gone) return;
const mine = finder && finder.byCode(n); // our own answer always comes first
if (mine) return go(at(`is/${mine.slug}/${mine.loose.includes(n) ? `?n=${n}` : ''}`), { replace: true });
let turn = 0;
async function look() {
const mine = ++turn, over = () => gone || mine !== turn;
wait();
const slow = setTimeout(() => {
if (over()) return;
$('.later', m).hidden = false;
$('[data-list]', m).onclick = () => { turn++; type('Its list', 'Type or scan the ingredient list from the pack and you get the answer.', { again: look }); };
}, 2500);
const began = Date.now(), f = await foodByBarcode(n);
clearTimeout(slow);
if (over()) return;
if (!f && navigator.onLine !== false && Date.now() - began > 5500) { // foods.js gives up after 6 seconds: that says nothing about this barcode
return type('Can\u2019t look it up', 'The food list we ask is not answering right now. Type or scan the list from the pack: that works without it.', { again: look });
}
if (!f) {
const off = navigator.onLine === false;
type(off ? 'No signal' : 'No list for this one', off ? 'We can\u2019t look up its ingredients right now. Type or scan the list from the pack: that works without signal.' : 'We couldn\u2019t find its ingredients. The list on the pack is all we need.', { again: off ? look : null });
if (off) { addEventListener('online', look, { once: true }); onLeave(() => removeEventListener('online', look)); }
return;
}
const name = [calmName(f.name), calmName(f.brand)].filter((x, i, a) => x && !(i && plain(a[0]).includes(plain(x)))).join(', '), text = (f.ingredients || '').replace(/^(?:ingredients?|made of)\s*:\s*/i, '').trim();
const r = autoAnswer(text, f.name);
if (!r.answer) return type(name ? nm(name) : 'No list for this one', r.none === 'empty' ? 'Nobody has typed in its ingredients yet. The list on the pack is all we need.' : `${esc(r.line)} The list on the pack is all we need.`, { name, front: f.name, source: f.source });
if (!mayAnswer(n)) { waiting = `code/?n=${n}`; return go(at('pro/?full'), { replace: true }); } // only when there really is an answer behind it
count(n);
setTimeout(() => { if (!over()) autoScreen({ text, code: n, name, source: f.source, date: f.date }, r); }, Math.max(0, 700 - (Date.now() - began))); // never a flash
}
look();
}
const LIST_FORM = `<form class="paste"><div class="over"><label for="paste">Type or scan the ingredient list</label><button class="tiny" type="button" data-paste hidden>Paste</button><button class="tiny" type="button" data-clear hidden>Clear</button></div><textarea id="paste" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Sugar, corn syrup, palm oil" aria-describedby="paste-how"></textarea>
<p class="hint" id="paste-how">${IOS ? 'Tap the box, tap it again, choose Scan Text. Then point at the list.' : ANDROID ? 'Tap the box, then the scan button of your keyboard. Then point at the list.' : 'Type the list, or paste it.'}</p>
<button class="btn main wide" type="submit">Get the answer</button><p id="paste-say" role="alert"></p></form>`;
function clear(el) { // what we just wrote must not hide under the dock or behind the keyboard
const d = $('.dock'), v = window.visualViewport, end = Math.min(d && d.getClientRects().length ? d.getBoundingClientRect().top : innerHeight, v ? v.offsetTop + v.height : innerHeight);
const over = el.getBoundingClientRect().bottom + 14 - end;
if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function listForm(o) {
const form = $('.paste'), box = $('#paste'), say = $('#paste-say'), pasteB = $('[data-paste]', form), clearB = $('[data-clear]', form);
const canPaste = !!(navigator.clipboard && navigator.clipboard.readText);
const tidy = () => { clearB.hidden = !box.value.trim(); pasteB.hidden = !canPaste || !clearB.hidden; say.textContent = ''; };
const tell = t => { say.textContent = t; clear(say); };
box.oninput = () => { tidy(); note({ paste: box.value }); };
clearB.onclick = () => { box.value = ''; tidy(); note({ paste: '' }); box.focus(); };
pasteB.onclick = async () => {
try { const x = await navigator.clipboard.readText(); if (x.trim()) { box.value = x; tidy(); note({ paste: x }); $('[type=submit]', form).focus({ preventScroll: true }); } else tell('There is nothing to paste yet.'); }
catch (e) { box.focus(); tell('Touch and hold the box, then tap Paste.'); }
};
form.onsubmit = e => {
e.preventDefault();
const text = box.value.trim(), r = autoAnswer(text, o.front || o.name || ''), key = o.code || keyOfText(text);
if (!r.answer) { box.focus({ preventScroll: true }); tell(r.line); return; }
if (!mayAnswer(key)) { giveBack = text; waiting = `label/${o.code ? `?n=${o.code}` : ''}`; return go(at('pro/?full')); }
box.blur();
lastPaste = text;
count(key);
autoScreen({ text, code: o.code, name: o.name, source: '', again: () => { giveBack = text; carried = o.name || ''; go(location.href, { replace: true }); } }, r);
};
let came = '';
try { came = sessionStorage.getItem('halal-or-nah label') || ''; sessionStorage.removeItem('halal-or-nah label'); } catch (e) { /* nothing came along */ }
const keep = came || giveBack || (history.state && history.state.paste);
giveBack = '';
if (keep) box.value = keep;
tidy();
onLeave(() => { if (box.isConnected) lastPaste = box.value.trim(); });
return came;
}
function label() {
const name = carried || (history.state && history.state.name) || ''; // typed into the search, or known from the barcode
carried = '';
if (name) { note({ name }); $('h1').textContent = name; $('.lead').textContent = 'Type or scan its ingredient list and get an automatic answer.'; }
$('.paste').outerHTML = LIST_FORM;
if (listForm({ name, code: gtin(new URLSearchParams(location.search).get('n') || '') })) $('.paste button[type=submit]').click(); // a whole label came over from the search
}
let lastPaste = '', giveBack = '', carried = '', waiting = ''; // the last list, for a message to us; a list to put back into the box; the answer that waits behind Pro
const codeInAddress = () => { const m = location.hash.match(/^#pro=(.{1,90})$/); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return m[1]; } };
function proPage() {
const box = $('#pro'), full = new URLSearchParams(location.search).has('full'), came = codeInAddress();
const form = $('.codeform', box), field = $('#pro-code'), say = $('#pro-say'), buy = $('[data-buy]', box);
let gone = false;
onLeave(() => { gone = true; document.documentElement.classList.remove('code'); });
const paint = p => {
main().classList.toggle('on', !!p);
$('[data-off]', box).hidden = !!p; $('[data-on]', box).hidden = !p;
$('#pro-full').hidden = !full || !!p;
box.classList.toggle('needs', full && !p);
$('label', form).textContent = p ? 'I have another code' : 'I have a code';
if (!p) return;
$('#pro-until').textContent = longDay(p.until);
const next = $('[data-waiting]', box);
if (waiting) { next.href = at(waiting); next.textContent = 'See the answer'; }
};
paint(pro());
const pick = () => {
const v = $('input[name=plan]:checked', box).value, url = v === 'year' ? SITE.PRO_YEAR_URL : SITE.PRO_MONTH_URL;
buy.textContent = url ? `Get one ${v}` : 'Opens soon';
if (url) { buy.href = url; buy.removeAttribute('aria-disabled'); } else { buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); }
};
$$('input[name=plan]', box).forEach(i => { i.onchange = pick; });
pick();
async function check(typed, mailed) {
const go = $('button', form), calm = new Promise(r => setTimeout(r, 900)); // long enough to read what is happening
if (go.disabled) return;
if (!mailed && typed.trim()) { say.className = 'busy'; say.textContent = 'Checking your code'; go.disabled = true; }
const r = await useCode(typed);
if (typed.trim()) await calm;
go.disabled = false; say.className = '';
if (gone) return;
if (mailed) {
document.documentElement.classList.remove('code');
if (r.wrong) field.value = typed;
}
if (!r.offline && codeInAddress()) history.replaceState(history.state, '', location.pathname + location.search); // checked: the code leaves the address
if (r.wrong) {
say.innerHTML = esc(r.wrong) + (r.help ? ` <a href="mailto:${esc(SITE.SUPPORT_EMAIL)}">${esc(SITE.SUPPORT_EMAIL)}</a>` : '');
if (mailed) form.scrollIntoView({ block: 'center' }); else field.focus();
return;
}
say.textContent = ''; field.value = '';
paint({ until: r.until });
scrollTo(0, 0);
$('[data-on] h1', box).focus({ preventScroll: true });
}
form.onsubmit = e => { e.preventDefault(); field.blur(); check(field.value); };
field.oninput = () => { say.textContent = ''; };
if (came) check(came, true);
}
addEventListener('hashchange', () => { // the button in the email, tapped while this page is open
if (!codeInAddress()) return;
if (main().dataset.kind === 'pro') proPage(); else go(at('pro/') + location.hash, { replace: true });
});
function stand(x) { // one pack on the shelf
const it = finder && finder.bySlug(x.s), held = finder && !it, loose = !held && x.c && (!it || it.loose.includes(x.c)); // loose: saved from a pack nobody has compared yet
const a = held || loose ? '' : it ? it.answer : x.a, pic = it && it.pic ? it.pic.replace(/\.s\.webp$/, '.m.webp') : '', name = it ? it.name : x.n;
const note = held ? 'We are reading this label again.' : a && it && x.a && a !== x.a ? `This answer changed. It was ${SAY[x.a] ? SAY[x.a].toLowerCase() : 'different'}.` : '';
return `<li class="stand${a ? ` is-${a}` : ''}"><a href="${ROOT}is/${x.s}/${loose ? `?n=${x.c}` : ''}"><span class="glass">${pic ? `<img${/\.webp$/.test(pic) ? '' : ' class="flat"'} src="${ROOT}${pic}" alt="" decoding="async">` : `<span class="letter" aria-hidden="true">${esc(name.replace(/[^A-Za-z0-9]/g, '').slice(0, 1).toUpperCase())}</span>`}</span>${a ? tag(a) : loose ? '<span class="tag pack">Check this pack</span>' : ''}<b>${nm(name)}</b>${note ? `<i>${note}</i>` : ''}</a><button class="off" type="button" data-off="${esc(x.s)}" aria-label="Remove ${esc(x.n)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`;
}
async function savedList() {
const box = $('#saved-list'), empty = box.innerHTML, lead = $('#saved-lead');
let gone = false;
onLeave(() => { gone = true; });
const honest = () => savedSay().then(t => { lead.textContent = t; });
honest();
if (navigator.serviceWorker) navigator.serviceWorker.ready.then(honest);
const paint = () => {
if (gone) return;
lead.hidden = !saved.length;
if (!saved.length) { box.innerHTML = empty; return; }
box.innerHTML = `<ul class="shelves">${saved.map(stand).join('')}</ul><div class="btns after"><button class="btn wide" type="button" data-send-list>Share the list</button></div>`;
$('[data-send-list]', box).onclick = () => share({ title: 'My list from Halal or Nah', text: listText() }, $('.after', box));
};
box.addEventListener('click', e => {
const b = e.target.closest('[data-off]');
if (!b) return;
const old = saved.slice(), i = saved.findIndex(x => x.s === b.dataset.off), name = saved[i].n;
saved.splice(i, 1); keepSaved(); paint();
const next = $$('[data-off]', box)[Math.min(i, saved.length - 1)] || $('h1');
next.focus();
const note = said(`Removed ${name}.`, 'Undo', () => { saved = old; keepSaved(); paint(); const again = $(`[data-off="${CSS.escape(old[i].s)}"]`, box); if (again) again.focus(); });
const ul = $('.shelves', box), li = document.createElement('li'); // it stands where the row was
if (!saved.length) return box.prepend(note);
li.className = 'gone'; li.append(note); ul.insertBefore(li, ul.children[i] || null);
});
paint();
homeScreenLine($('#saved-tip'));
try { await index(); await mergeSaved(); } catch (e) { /* what is on the phone is enough */ }
paint();
}
function listText() {
const by = {};
for (const x of saved) { const it = finder && finder.bySlug(x.s), a = x.c && (!it || it.loose.includes(x.c)) ? 'pack' : it ? it.answer : finder ? '' : x.a; if (a) (by[a] = by[a] || []).push(it ? it.name : x.n); }
return ['My list from Halal or Nah', ...['halal', 'depends', 'likely', 'haram', 'pack'].filter(a => by[a]).map(a => `\n${SAY[a] || 'Not compared yet, check the pack'}\n${by[a].join('\n')}`), `\nChecked by the US label. Recipes change, so read your pack.\n${ROOT}`].join('\n');
}
function words() {
const id = new URLSearchParams(location.search).get('word');
const el = id && (document.getElementById(`w-${id}`) || $$('details[data-key]').find(d => d.dataset.key.split(' ').includes(id)));
if (!el) return;
if (el.matches('details')) el.open = true;
requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
}
function ask() {
const p = new URLSearchParams(location.search), box = $('#msg'), wrong = p.get('why') === 'mistake';
const write = name => {
const c = gtin(p.get('code') || ''), lines = [];
if (wrong) lines.push(`Salam, I think your answer${name ? ` for ${name}` : ''} is not right.`, 'My pack says: ');
else lines.push(`Salam, can you check this one for me?`, `Product: ${name || ''}`);
if (c) lines.push(`Barcode: ${c.replace(/^0(?=\d{12}$)/, '')}`);
if (p.get('paste') && lastPaste) lines.push(`Label: ${lastPaste.slice(0, 1500)}`);
return lines.join('\n');
};
if (wrong) { $('h1').textContent = 'Tell us'; }
const slug = p.get('about');
let name = (p.get('name') || '').slice(0, 80);
const fill = () => { box.value = write(name); };
if (slug) {
const known = pages && pages[`is/${slug}/`];
if (known) name = (known.a.match(/data-name="([^"]*)"/) || [])[1] || '';
const d = document.createElement('textarea'); d.innerHTML = name; name = d.value;
if (!name) index().then(f => { const it = f.bySlug(slug); if (it && box.value === write('')) { name = it.name; fill(); } }).catch(() => {});
}
if (slug || name || p.get('code') || p.get('paste') || wrong) fill();
$('[data-copy]').onclick = async e => {
const ok = await copy(box.value.trim());
e.target.textContent = ok ? 'Copied' : 'Select the text and copy it';
setTimeout(() => { if (e.target.isConnected) e.target.textContent = 'Copy the message'; }, 2500);
};
}
function sendVia(a, e) {
const text = $('#msg').value.trim();
if (a.dataset.send === 'email') { a.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Please check this one')}&body=${encodeURIComponent(text)}`; return; }
copy(text).then(ok => { if (ok) a.after(said('Your message is copied. Paste it there.')); });
}
const SCREENS = { home, answer, code, label, saved: savedList, words, ask, pro: proPage };
function enter(o = {}) {
const f = SCREENS[main().dataset.kind];
if (f) f(o);
}
async function take(name) {
const r = await fetch(at(name), { priority: 'low' });
if (!r.ok) throw new Error(r.status);
return r.json();
}
let busy = false;
async function freshen(tries = 4) { // a new version is here: show its answers now, load its code with the next screen
if (busy) return;
busy = true;
let whole = false;
try {
const now = await fetch(at('version.json'), { cache: 'no-store' }).then(r => r.json());
if (now.v !== set.v) {
const [b, list] = await Promise.all([now.bundle, now.index].map(take)); // nothing changes before both are here
if (now.app !== set.app || now.look !== set.look) stale = true;
pages = b.pages; useList(list); asked = Promise.resolve(finder); says = null;
Object.assign(set, now);
const p = pages[keyOf(location)] || pages['404'], m = main(), kind = m.dataset.kind, q = $('#q', m);
if (q && q.value) q.dispatchEvent(new Event('input')); // the list under a typed name
else if (/^(answer|held|home|shelf|swaps|saved)$/.test(kind) && document.activeElement !== q) {
const t = document.createElement('template');
t.innerHTML = `<main${p.a}>${p.m}</main>`;
window.ended(t.content);
const n = t.content.firstChild, looks = x => [x.dataset.answer, ...$$('.why, .packs, .packs-note, .variant, .forpack, .order, .truth, .label, .row, .swap', x).map(y => y.textContent)].join('|');
if (looks(n) !== looks(m)) {
const was = m.dataset.answer;
draw(p, { keep: true });
if (was && was !== n.dataset.answer) $('.body', main()).prepend(said(p.k === 'answer' ? 'We just updated this answer.' : 'We took this answer down to check it again.'));
}
}
}
whole = true;
} catch (e) { /* no signal, or an iPhone stopped the old worker while it was fetching this for us: once more */ }
busy = false;
if (!whole && tries) setTimeout(freshen, 1200, tries - 1);
}
let lastLook = 0;
async function checkVersion() {
if (Date.now() - lastLook < 60000 || navigator.onLine === false) return;
lastLook = Date.now();
try {
const r = await fetch(at('version.json'), { cache: 'no-store' });
if (r.redirected && new URL(r.url).origin !== location.origin) return moved(new URL('./', r.url).href);
if (!r.ok) return;
const now = await r.json();
if (now.v !== set.v) { if (worker) worker.update().catch(() => {}); freshen(); }
} catch (e) { /* no signal */ }
}
async function moved(to) { // the site has a new address: hand over the list, then go there
try {
for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === ROOT) await r.unregister();
for (const k of await caches.keys()) if (k.startsWith('halal-or-nah')) await caches.delete(k); // ours only
} catch (e) { /* carry on */ }
location.replace(to + (keyOf(location) || '') + location.search + (saved.length ? `#saved=${saved.map(ticket).join('.')}` : ''));
}
if (location.hash.startsWith('#saved=')) {
const ids = location.hash.slice(7);
history.replaceState(history.state, '', location.pathname + location.search);
if (/^[a-z0-9.-]+$/.test(ids)) document.cookie = `saved=${[...new Set([...cookieIds(), ...ids.split('.')])].join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax`;
}
let worker = null;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
navigator.serviceWorker.register(at('sw.js'), { scope: ROOT, updateViaCache: 'none' }).then(r => { worker = r; }).catch(() => {});
navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.v && e.data.v !== set.v) freshen(); });
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { window.ended(); checkVersion(); } }); // it may be a new day
addEventListener('online', checkVersion);
enter({ first: true });
if (navigator.serviceWorker && navigator.serviceWorker.controller) checkVersion(); // this page came from the phone: is there anything newer?
if (history.state && history.state.y) requestAnimationFrame(() => scrollTo(0, history.state.y));
if (cookieIds().length > saved.length) mergeSaved().then(n => { if (n) paintSave(); }).catch(() => {});
index().catch(() => {});
const idle = window.requestIdleCallback || (f => setTimeout(f, 400));
const later = () => idle(() => {
take(set.bundle).then(b => { if (!pages) pages = b.pages; }).catch(() => {});
setTimeout(checkVersion, 1500);
const c = navigator.connection || {};
if (!c.saveData && !/2g/.test(c.effectiveType || '') && navigator.serviceWorker) navigator.serviceWorker.ready.then(async r => { const f = await index(); setTimeout(() => r.active && r.active.postMessage({ pics: [...f.items.map(x => x.pic).filter(Boolean), ...f.signs] }), 3000); }).catch(() => {});
}, { timeout: 2500 });
if (document.readyState === 'complete') later(); else addEventListener('load', later);
