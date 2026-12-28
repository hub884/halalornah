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
else if (/[ic]/i.test(c) && !LETTER.test(t[e - 1]) && /^(?:ingredients?|contains)\s*:/i.test(t.slice(e, e + 16))) break;
else if (c === ';' || (c === '.' && !(/\d/.test(t[e - 1]) && /\d/.test(t[e + 1] || '')))) break;
else if (c === '\n') {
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
if ((s && LETTER.test(t[s - 1])) || !free(s, e) || (/[.,]/.test(t[s - 1] || '') && /\d/.test(t[s]) && /\d/.test(t[s - 2] || ''))) { re.lastIndex = s + 1; continue; }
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
if (f.id === 'shortening' && /\b(?:oils?|vegetables?|palm|soy|soybean|canola|cottonseed|lard|tallow|fats?|animals?)\b/i.test(bracket(t, f.e).replace(/\bcontains?\b[^,;]*/gi, ''))) return false;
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
const HIDDEN = /[\u00ad\u200b\u200c\u200d\u2060\ufeff]/;
const base = c => { const x = c.normalize('NFD')[0]; return x.length === 1 ? x : c; };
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
const forms = w => [...new Set([w, w.replace(/s$/, ''), w.replace(/(ss|[xzo]|[cs]h)es$/, '$1'), w.replace(/ies$/, 'y')])].filter(x => x === w || (x.length > 2 && x !== 'and'));
const ours = w => [...new Set([...forms(w), w.replace(/es$/, '')])].filter(x => x === w || (x.length > 2 && x !== 'and'));
const same = (typed, our) => { if (typed === our) return true; const f = ours(our); return forms(typed).some(x => f.includes(x)); };
const KIND = new Set(`ale almond american apple assorted bacon ball banana bar base based bbq bean bear beef beer berry biscuit black blackberry blue blueberry boneless bread brown brownie buffalo burger butter cajun cake candy cane caramel
cereal cheddar cheese cherry chewy chicken chili chip chocolate christmas chunk chunky cider cinnamon cocoa coconut coffee cola cookie cool corn cracker cream creamy creme crispy crunchy crust cube cup cupcake
dark dessert diet dinner dip donut dough doughnut drink dry egg energy extract extreme fish flamin flaming flavor flavored float frappe free freeze french fresh fried fries frost frosted frosting frozen fruit fruity fudge
gelatin ginger ginseng glacier glazed grape green guacamole gum gummi gummy ham hard hazelnut honey hot ice icing instant jalapeno jam jelly jerky juice juicy ketchup kettle kombucha korean lemon lemonade lime limon lollipop
mac macaroni malt malted mango marinade marshmallow marshmellow mayo meat milk mini mint mix mixed mocha mustard nacho neapolitan noodle nugget nut oat oatmeal onion orange original pancake pasta patties pbj peach peanut peelable
pepperoni peppermint pickle pie piece pineapple pistachio pizza plain plant popcorn popsicle pork potato pouch powder pretzel protein pudding puff pumpkin punch pure queso ramen raspberry raw red refrigerated regular rice ring
roasted roll salad salt salted salty sandwich sauce sausage sea seasoning shake shell simply slice slush smoked smokehouse smoothie snack snake soda soup sour soy sparkling speculoos spicy spread steak stick straw strawberry sugar sweet
syrup tangy tea teriyaki toast tomato tortilla treat truffle tube turkey twist vanilla vegan veggie waffle water watermelon white wing worm wrapped yellow yogurt zero and with no maple spearmint wintergreen`.split(/\s+/).flatMap(ours));
const OTHER = new Set(['whopper', 'simply', 'breyers', 'gatorade zero', 'haagen dazs', 'motts']);
const kind = w => w.every(x => /^\d+$/.test(x) || forms(x).some(y => KIND.has(y)));
function makeSearch(index) {
const items = index.products.map(([slug, name, brand, answer, shelf, nicks, pic, bars, marks]) => {
const codes = bars.map(c => c.slice(0, 13)), loose = bars.filter(c => c[13]).map(c => c.slice(0, 13));
const n = plain(name), b = plain(brand), k = nicks.map(plain), called = nicks.filter(x => x[0] === '=').map(plain);
const tokens = [...new Set([...n.split(' '), ...b.split(' '), ...k.join(' ').split(' ')])].filter(Boolean);
return { slug, name, brand, answer, shelf, pic, codes, loose, marks: marks.map ? marks : [], say: marks.map ? '' : marks, n, b, k, called, tokens, own: [...new Set([...n.split(' '), ...b.split(' ')])], many: tokens.map(ours), tight: [n, ...k].map(s => s.replace(/ /g, '')),
starts: [n, ...k].flatMap(s => s.split(' ').map((_, i, a) => a.slice(i).join(''))) };
});
const FILL = new Set('is are the a an it do does can could i you we muslims muslim eat drink have halal haram nah or not ok okay safe for to in of my this'.split(' '));
const ask = query => {
const all = plain(query).split(' ').filter(Boolean), w = all.filter((x, i) => !FILL.has(x) || (i === all.length - 1 && all.length === 1));
return w.length ? w : all;
};
const CLEAN = 5.5;
const typos = len => (len < 4 ? 0 : len < 7 ? 1 : 2);
function wordScore(q, it, last, taken = []) {
let best = 0;
const mine = forms(q);
for (const [i, t] of it.tokens.entries()) {
let s = 0;
if (t === q) s = 10;
else if (t.startsWith(q)) s = last || q.length > 2 ? 9 - Math.min(3, (t.length - q.length) / 4) : 0;
else if (it.many[i].some(x => mine.includes(x))) s = 8.5;
else if (taken.includes(t)) s = 0;
else if (q.length > 4 && q.startsWith(t) && t.length > 3 && t.length >= q.length * .7) s = CLEAN;
else {
const max = typos(q.length);
if (max && (t[0] === q[0] || t[1] === q[1])) {
const d = Math.min(distance(q, t, max), t.length > q.length ? distance(q, t.slice(0, q.length), max) + .4 : 9);
if (d <= max && (d < 2 || t[0] === q[0])) s = 5.4 - 1.5 * d;
}
}
if (s > best) best = s;
}
return best;
}
const book = (list, least) => {
const all = new Set(list.flatMap(forms)), cut = new Map();
all.delete('and');
for (const x of all) for (let j = 0; j < (x.length === 4 ? 4 : 1); j++) { const c = x.slice(0, j) + x.slice(j + 1); cut.set(c, [...(cut.get(c) || []), x]); }
return w => (w.length < 3 ? [] : [...new Set([...(w.length > least ? forms(w.slice(1)).filter(x => all.has(x)) : []), ...forms(w).flatMap(x => cut.get(x) || [])])]);
};
const heads = book(items.flatMap(it => [it.n, it.b, ...it.k].flatMap((s, k) => s.split(' ').map((x, i, a) => {
const on = a.slice(0, i + 1), all = i === a.length - 1, t = on.join('');
return (all ? t.length > 3 : k < 2 && t.length > 4 && x !== 'and') && !kind(on) ? t : '';
}))).filter(Boolean), 4), any = book(items.flatMap(it => it.tokens), 3);
const right = w => (w.length < 2 ? heads(w.join('')) : [...(kind(w) ? [] : heads(w.join(''))), ...w.flatMap((x, i) => any(x).map(y => w.map((z, j) => (i === j ? y : z)).join(' ')))]);
function find(query, limit = 20) {
const hits = look(query, limit);
if (hits.length && !hits.close) return hits;
const more = right(ask(query)).slice(0, 8).map(q => look(q, limit)).filter(x => !x.close).flat();
return Object.assign([...new Set([...more, ...hits])].slice(0, limit), { close: true, far: !hits.length && more.length > 0 });
}
function look(query, limit) {
const words = ask(query), q = words.join(' ');
if (!q) return [];
const tight = q.replace(/ /g, ''), side = [q, plain(query)].filter(x => x.includes(' ')).map(x => ` ${x}`), out = [];
for (const it of items) {
let s = 0;
if (it.n === q || it.k.includes(q)) s = 200;
else if (it.n.startsWith(q)) s = 150;
else if (it.k.some(k => k.startsWith(q))) s = 135;
else if (it.b.startsWith(q)) s = 130;
else if (tight.length > 2 && it.tight.some(t => t.startsWith(tight))) s = 120;
else if (side.some(x => ` ${it.n}`.includes(x))) s = 110;
let sum = 0, all = true, fit = s > 0 ? 2 : 0;
const taken = words.filter(w => it.tokens.includes(w)), v = words.map((w, i) => wordScore(w, it, i === words.length - 1, taken));
for (const x of v) { if (!x) all = false; sum += x; }
if (!fit) fit = v.every(x => x > CLEAN) ? 2 : v.every(x => x >= CLEAN) ? 1 : 0;
if (all) s = Math.max(s, 60 + 4 * sum / words.length);
if (!s && tight.length > 3) {
if (it.starts.some(t => t.startsWith(tight))) { s = 70; fit = 2; }
else if (it.tight.some(t => t.includes(tight)) && (words.length > 1 || it.tokens.some(t => t.includes(tight)))) { s = 66; fit = 1; }
else if (!taken.length) {
const max = typos(tight.length);
for (const t of it.tight) { const d = distance(tight, t.slice(0, tight.length + (t.length > tight.length ? 0 : 1)), max); if (d <= max) s = Math.max(s, 58 - 8 * d); }
}
}
if (s) out.push([s, it, fit, s >= 150 || q.length < 3 || (words.length < 2 ? whole(it, query) : words.every(x => it.tokens.some(y => same(x, y)))) ? 1 : 0]);
}
out.sort((a, b) => b[3] - a[3] || b[0] - a[0] || a[1].n.length - b[1].n.length || (a[1].n < b[1].n ? -1 : 1));
const top = Math.max(0, ...out.map(x => x[0])), best = Math.max(...out.map(x => x[2]));
const first = it => words.length < 2 && [it.n, it.b].some(s => s[0] === q[0] && distance(q, s.split(' ')[0], 1) < 2);
const on = out.filter(x => (x[0] >= top - 95 || x[0] >= 80) && (x[2] === best || (best === 1 && first(x[1])))).slice(0, limit);
return Object.assign(on.map(x => x[1]), { close: best < 2 });
}
function meant(query) {
const all = find(query, 40), one = all.length === 1 && !all.close ? all[0] : null, q = ask(query).join(' '), t = q.replace(/ /g, '');
const named = all.filter(it => it.n === plain(query) || `${it.b} ${it.n}` === q || ask(it.name).join(' ') === q || it.tight[0] === t || it.called.includes(q));
if (named.length === 1) return named[0];
if (!one || OTHER.has(q)) return null;
const w = ask(query), name = ask(one.name), brand = one.b.split(' ');
const maker = ask(one.brand.replace(/\(.*?\)/g, ''));
if (w.length < maker.length && w.every(x => maker.some(y => same(x, y)))) return null;
if (kind(w) && !one.n.startsWith(q) && !maker.every(x => w.some(y => same(y, x)))) return null;
const bare = plain(one.name.replace(/\(.*?\)/g, '')).split(' ').filter((x, i) => x !== brand[i] && !/^(original|classic)$/.test(x));
let own = 0;
while (own < brand.length && w[own] && same(w[own], brand[own])) own++;
return one.tight.some(x => same(t, x)) || name.some((_, i) => same(t, name.slice(0, i + 1).join('')))
|| (w.every(x => name.some(y => same(x, y))) && w.some(x => same(x, name[0])))
|| (bare.length === w.length - own && bare.every((x, i) => same(w[own + i], x))) ? one : null;
}
function guess(query, found, done) {
if (!found.length) return 0;
if (found.close) return 2;
if (found.length > 1 || meant(query)) return 0;
const it = found[0], w = ask(query), q = w.join(' '), t = q.replace(/ /g, '');
const last = w[w.length - 1], vague = kind(w.slice(0, -1)) && [...KIND].some(x => x.startsWith(last));
const starts = x => x.startsWith(q) || x.replace(/ /g, '').startsWith(t), begins = starts(it.n) || (!vague && [`${it.b} ${it.n}`, ...it.k].some(starts));
const whole = it.tokens.some(x => same(last, x));
return done || (whole && !begins) ? 2 : whole || !begins ? 1 : 0;
}
function whole(it, query) {
const w = ask(query), t = w.join('');
const joined = s => s.split(' ').some((_, i, a) => a.some((_, j) => j >= i && same(t, a.slice(i, j + 1).join(''))));
return w.every(x => it.tokens.some(y => same(x, y))) || [it.n, `${it.b} ${it.n}`, ...it.k].some(joined);
}
function listed(query, done) {
const found = find(query, 40), unsure = guess(query, found, done), match = (done && meant(query)) || null, w = ask(query), last = w[w.length - 1];
const has = it => whole(it, query) || (!done && w.length > 1 && w.slice(0, -1).every(x => it.tokens.some(y => same(x, y))) && it.tokens.some(y => y.startsWith(last)));
return { found, unsure, match, ours: match ? [match] : unsure ? found.filter(has) : found };
}
function near(query, limit = 4) {
const words = ask(query).filter(w => w.length > 2), out = [];
const has = (it, w) => it.own.some(t => same(w, t));
const rare = words.map(w => { const n = items.filter(it => has(it, w)).length; return n ? Math.log(items.length / n) : 0; });
for (const it of items) {
const brand = it.b.split(' ');
let s = 0;
words.forEach((w, i) => { if (has(it, w)) s += rare[i] * (brand.some(b => same(w, b)) ? 2.5 : 1); });
if (s > 2.5) out.push([s, it]);
}
return out.sort((a, b) => b[0] - a[0] || a[1].n.length - b[1].n.length).slice(0, limit).map(x => x[1]);
}
return { items, signs: index.signs || [], find, meant, guess, listed, whole, near, ask, byCode: code => items.find(it => it.codes.includes(code)), bySlug: slug => items.find(it => it.slug === slug) };
}
const checks = d => {
let sum = 0;
for (let i = d.length - 2, w = 3; i >= 0; i--, w = 4 - w) sum += d[i] * w;
return (10 - sum % 10) % 10 === +d[d.length - 1];
};
function wide(s) {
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
const SITE = {"FINAL_ADDRESS": true, "email": "thehalalornah@vaultra.us", "PRO_YEAR_PRICE": "$29.99", "PRO_MONTH_PRICE": "$4.99", "PRO_YEAR_URL": "https://vaultra.us/cart/clear?return_to=/cart/add?items[][id]=68555359944781%26items[][quantity]=1%26items[][selling_plan]=23003365453%26return_to=/checkout", "PRO_MONTH_URL": "https://vaultra.us/cart/clear?return_to=/cart/add?items[][id]=68555359977549%26items[][quantity]=1%26items[][selling_plan]=23003398221%26return_to=/checkout", "PRO_CODES": [], "PRO_RENEWS": true, "FREE_START": 3, "FREE_A_DAY": 1, "SUPPORT_EMAIL": "thehalalornah@vaultra.us", "RING": {"caps": {" ": 200, "!": 300, "\"": 454, "#": 598, "$": 555, "%": 973, "&": 760, "'": 252, "(": 363, ")": 363, "*": 407, "+": 641, ",": 306, "-": 333, ".": 306, "/": 300, "0": 593, "1": 594, "2": 594, "3": 594, "4": 595, "5": 593, "6": 594, "7": 594, "8": 594, "9": 593, ":": 335, ";": 335, "<": 641, "=": 641, ">": 641, "?": 613, "@": 1000, "A": 723, "B": 720, "C": 732, "D": 738, "E": 682, "F": 620, "G": 802, "H": 752, "I": 299, "J": 601, "K": 722, "L": 589, "M": 869, "N": 752, "O": 792, "P": 680, "Q": 792, "R": 729, "S": 678, "T": 639, "U": 745, "V": 692, "W": 963, "X": 704, "Y": 697, "Z": 651, "[": 349, "\\": 300, "]": 349, "^": 641, "_": 517, "`": 226, "a": 578, "b": 607, "c": 570, "d": 607, "e": 582, "f": 323, "g": 606, "h": 600, "i": 265, "j": 263, "k": 567, "l": 265, "m": 888, "n": 600, "o": 612, "p": 607, "q": 607, "r": 378, "s": 555, "t": 339, "u": 599, "v": 545, "w": 794, "x": 570, "y": 545, "z": 518, "{": 393, "|": 252, "}": 393, "~": 641}, "halal": [2000, 486, 5], "haram": [2000, 474, 5], "depends": [2000, 331, 9], "likely": [2000, 593, 15]}, "GROUND": "#041612", "MEANS": {"halal": "We read the whole label and nothing haram is on it. A halal certificate also checks the kitchen and the machines. We don’t.", "haram": "The label names something haram, like pork. Or it has meat, animal fat or gelatin and names no halal source.", "likely": "One of the ingredients often comes from a haram source, and the label does not say where this one is from. So we are careful.", "depends": "Halal groups do not agree on one of the ingredients. Or it is a restaurant, and one place can differ from the next."}, "ICONS": {"bars": "<path d=\"M3 5v14M6.5 5v14M9.5 5v14M13 5v14M15.5 5v14M18.5 5v14M21 5v14\"/>", "check": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.75\"/><path d=\"m15.5 15.5 5.75 5.75\"/>", "share": "<circle cx=\"6\" cy=\"12\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"5.6\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"18.4\" r=\"2.6\"/><path d=\"M8.4 10.7l6.8-3.8M8.4 13.3l6.8 3.8\"/>", "type": "<path d=\"M3 6h18v12H3Z\"/><path d=\"M6.5 10v4M10 10v4M13 10v4M16.5 10v4\"/>", "photo": "<path d=\"M3 7h4l2-3h6l2 3h4v13H3Z\"/><circle cx=\"12\" cy=\"13\" r=\"3.75\"/>", "on": "<path d=\"M4 12h15M13 5.5l6.5 6.5-6.5 6.5\"/>"}};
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
const INSIDE = /Instagram/i.test(UA) ? 'Instagram' : /BytedanceWebview|musical_ly|Trill|TikTok|aweme/i.test(UA) ? 'TikTok' : /Barcelona/.test(UA) ? 'Threads' : /FBAN|FBAV|FB_IAB/.test(UA) ? 'Facebook' : /Snapchat/.test(UA) ? 'Snapchat' : '';
const INSTALLED = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${SITE.ICONS[k]}</svg>`;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const sayDay = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const store = {
get(k, d) { try { return JSON.parse(localStorage.getItem(`halal-or-nah ${k}`)) ?? d; } catch (e) { return d; } },
set(k, v) { try { localStorage.setItem(`halal-or-nah ${k}`, JSON.stringify(v)); } catch (e) { } },
};
set.root = ROOT;
$$('link[rel~=icon], link[rel=apple-touch-icon], link[rel=manifest], .dock a').forEach(l => { l.href = l.href; });
const GO = { halal: 'halal', haram: 'haram', likely: 'likely', depends: 'depends', HALAL: 'halal', HARAM: 'haram', MOST_LIKELY_HARAM: 'likely', IT_DEPENDS: 'depends' };
const nm = s => esc(s).replace(/[\w-]+/g, x => (x.length < 13 && /\w-\w/.test(x) ? `<span class="nb">${x}</span>` : x));
const mini = inside => `<span class="mini"><svg viewBox="0 0 72 72" aria-hidden="true"><circle class="l" cx="36" cy="36" r="26"/></svg>${inside}</span>`;
const CODE = '<svg class="code" viewBox="0 0 26 18" aria-hidden="true"><path d="M1 0v18M4.5 0v18M7 0v18M11 0v18M14.5 0v18M17 0v18M21 0v18M24.5 0v18"/></svg>';
const picOf = it => (it.pic ? `<img class="pic${/\.webp$/.test(it.pic) ? '' : ' flat'}" src="${ROOT}${it.pic}" alt="" width="48" height="48" loading="lazy" decoding="async">` : `<span class="pic letter" aria-hidden="true">${esc(it.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 1).toUpperCase())}</span>`);
function row(it, o = {}) {
const open = o.code && it.loose && it.loose.includes(o.code);
return `<li><a class="row" href="${ROOT}is/${it.slug}/${open ? `?n=${o.code}` : ''}">${mini(picOf(it))}<span class="txt"><b>${nm(it.name)}</b><span class="ans">${open ? '<span class="tag pack">Check this pack</span>' : '<i>Tap for the answer</i>'}</span></span></a></li>`;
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
($('dialog[open]') || document.body).append(a); a.select(); a.setSelectionRange(0, text.length);
let ok = false;
try { ok = document.execCommand('copy'); } catch (e) { }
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
const useList = d => { finder = makeSearch(d); finder.items.forEach((x, i) => { x.kind = d.shelves[x.shelf][0]; x.wide = parseInt(d.shapes.slice(2 * i, 2 * i + 2), 16) / 50; });
const held = (d.held || []).map(([slug, name, codes]) => ({ slug, codes, words: plain(name).split(' ') }));
finder.taken = (code, name) => { const has = new Set(plain(name || '').split(' ')); return (held.find(h => h.codes.includes(code) || h.words.every(w => has.has(w))) || {}).slug || ''; };
return finder; };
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
const page = document.documentElement;
let turns = 0, here = keyOf(location);
function move(way, put) {
const mine = ++turns, old = () => { page.className = page.className.replace(/ ?go-\w+/g, ''); };
old();
if (!way || calm() || document.hidden || !document.startViewTransition) { put(); return false; }
page.classList.add(`go-${way}`);
const t = document.startViewTransition(() => { if (mine === turns) put(); }), over = () => { if (mine === turns) old(); };
t.ready.catch(() => {}); t.finished.then(over, over);
return true;
}
let held = null;
const sharp = new Set();
function draw(p, o = {}) {
const key = keyOf(location), way = o.keep || o.find || o.native || key === here ? '' : o.back ? 'back' : o.landed ? 'land' : held && held.isConnected && p.k === 'answer' ? 'grow' : 'on';
here = key;
const address = location.href;
const from = way === 'grow' && held;
if (from) from.classList.add('grows');
if (!move(way, () => { paint(p, o, address); if (from) main().classList.add('grown'); }) && way) main().classList.add('enter');
held = null;
}
function paint(p, o, address) {
leave();
const box = document.createElement('template');
box.innerHTML = `<main id="main" class="${p.c}" data-kind="${p.k}"${p.a} tabindex="-1">${p.m}</main>`;
window.ended(box.content);
if (o.back) box.content.firstChild.classList.remove('fresh');
pinLinks(box.content, address);
main().replaceWith(box.content);
document.title = p.t;
$('meta[name=theme-color]').content = p.h || SITE.GROUND;
$$('.dock a').forEach(a => (a.dataset.tab === p.b ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (window.lateFont) { document.fonts.add(window.lateFont); window.lateFont = null; }
if (p.k === 'answer') window.seat(main());
enter(o);
if (o.keep) return;
if (o.find && $('#q')) { }
else { const h = $('h1', main()); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
scrollTo(0, o.y || 0);
}
let notes = null, noteTimer;
function note(o) { notes = { ...notes, ...o }; clearTimeout(noteTimer); noteTimer = setTimeout(keepNotes, 250); }
function keepNotes() {
clearTimeout(noteTimer);
if (notes) try { history.replaceState({ ...history.state, ...notes }, ''); } catch (e) { }
notes = null;
}
addEventListener('pagehide', keepNotes);
let depth = (history.state && history.state.i) || 0;
function go(url, o = {}) {
const u = new URL(url, location.href), p = pages && pages[keyOf(u)];
keepNotes();
if (!p || stale) { if (o.replace) location.replace(u.href); else location.href = u.href; return; }
if (p.k === 'pro' && !drawPro && !o.bare) {
const m = main(), on = bare => () => { if (main() === m) go(url, { ...o, bare }); };
return void Promise.race([loadPro(), new Promise((r, no) => setTimeout(no, 2500))]).then(on(false), on(true));
}
history.scrollRestoration = 'manual';
if (!o.replace) depth++;
const over = !!sheetPage;
sheetPage = '';
const st = { y: 0, in: o.replace ? history.state && history.state.in : 1, i: depth };
try { history[o.replace || over ? 'replaceState' : 'pushState'](st, '', u.href); } catch (e) { location.href = u.href; return; }
draw(p, o);
}
addEventListener('popstate', e => {
clearTimeout(noteTimer); notes = null;
if (sheetPage) {
const stay = sheetPage === location.href && (e.state?.i || 0) === depth;
sheetPage = '';
closeSheet();
if (stay) return;
}
if (e.state?.sheet && keyOf(location) === here) {
if (e.state.sheet === 'cart') return void pull($('[data-roll]'));
const link = $$('a[data-says]').find(a => a.dataset.says === e.state.sheet);
if (link) return sheet(link.dataset.says, link);
}
const p = pages && pages[keyOf(location)];
if (!p || stale) return location.reload();
const to = (e.state && e.state.i) || 0, back = to <= depth;
depth = to;
draw(p, { y: e.state && e.state.y, back: true, native: e.hasUAVisualTransition || !back });
});
addEventListener('scroll', () => note({ y: scrollY }), { passive: true });
document.addEventListener('click', e => {
const a = e.target.closest('a[href]');
if (a && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
if (a.dataset.says) { e.preventDefault(); return sheet(a.dataset.says, a); }
if (a.dataset.send) return sendVia(a, e);
if ('back' in a.dataset && history.state && history.state.in) { e.preventDefault(); return history.back(); }
const hash = a.getAttribute('href')[0] === '#';
if (hash) {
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
held = a.matches('.tile') ? $('.pk', a) : null;
if (k === 'swaps/') fromPack = main().dataset.slug || '';
carried = a.dataset.carry || '';
go(a.href, { find: a.hasAttribute('data-find'), numbers: 'numbers' in a.dataset, scan: a.matches('.dock [data-tab=scan]') || k === 'scan/', replace: a.href === location.href });
}
return;
}
const m = e.target.closest('.print mark, .marked dt mark');
if (m && m.closest('.label')) {
const same = $$('.marked dt mark', m.closest('.label')).find(x => x.textContent.replace(/\s+/g, ' ').trim().toLowerCase() === m.textContent.replace(/\s+/g, ' ').trim().toLowerCase());
const link = same && $('a[data-says]', same.closest('dt').parentNode);
if (link) return sheet(link.dataset.says, link);
if (same) return same.scrollIntoView({ block: 'center' });
}
const b = e.target.closest('button');
if (!b) return;
if (b.dataset.roll !== undefined) pull(b);
else if (b.dataset.save !== undefined) toggleSave(b);
else if (b.dataset.share !== undefined) shareAnswer(b);
else if (b.dataset.wholeList !== undefined) {
const p = $('.print', b.parentNode), k = $('mark', p) || p, was = k.getBoundingClientRect().top;
p.classList.remove('cut'); b.remove();
scrollBy(0, k.getBoundingClientRect().top - was);
p.tabIndex = -1; p.focus({ preventScroll: true });
}
});
addEventListener('touchstart', () => {}, { passive: true });
const short = slug => {
let h = 2166136261;
for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
return (h >>> 0).toString(36).padStart(5, '0').slice(-5);
};
const ticket = x => short(x.s) + (x.c ? `-${x.c}` : '');
const cookiePath = new URL(ROOT).pathname;
const cookieIds = () => ((document.cookie.match(/(?:^|; )saved=([^;]*)/) || [])[1] || '').split('.').filter(Boolean);
let saved = [].concat(store.get('saved', [])).filter((x, i, a) => x && x.s && a.findIndex(y => y && y.s === x.s) === i);
function keepSaved() {
store.set('saved', saved);
document.cookie = `saved=${saved.slice(0, 600).map(ticket).join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
}
async function mergeSaved() {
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
const packCode = () => ($('.forpack') ? gtin(new URLSearchParams(location.search).get('n') || '') : '');
function paintSave() {
for (const b of $$('[data-save]')) {
const on = isSaved(b.dataset.save);
b.setAttribute('aria-pressed', on);
$('span', b).textContent = on ? 'Saved' : 'Save';
}
}
function brief(t, source) {
const place = source.closest('.keepit');
if (!place) return;
if (place.nextElementSibling?.matches('.said')) place.nextElementSibling.remove();
place.after(t);
const end = () => (t.contains(document.activeElement) ? setTimeout(end, 2000) : t.remove());
setTimeout(end, 7000);
}
function toggleSave(b) {
const m = main().dataset, slug = b.dataset.save;
if (isSaved(slug)) {
const old = saved.slice();
saved = saved.filter(x => x.s !== slug); keepSaved(); paintSave();
brief(said('Removed from your list.', 'Undo', () => { saved = old; keepSaved(); paintSave(); b.focus(); }), b);
} else {
const c = packCode();
saved.unshift({ s: slug, n: m.name, a: m.answer, d: today(), ...(c && { c }) });
keepSaved(); paintSave();
savedSay().then(t => { if (b.isConnected && isSaved(slug)) brief(said(t, 'Your shelf', () => go(at('saved/'))), b); });
}
}
async function copyIsHere() {
try {
const r = await navigator.serviceWorker.getRegistration(ROOT);
if (!r || !r.active) return false;
for (const k of await caches.keys()) if (/^halal-or-nah [0-9a-f]{10}$/.test(k)) {
const u = (await (await caches.open(k)).keys()).map(x => x.url);
if (u.includes(at('shell.html')) && u.some(x => x.startsWith(at('a/all.')))) return true;
}
} catch (e) { }
return false;
}
const savedSay = async () => `Saved on this phone.${await copyIsHere() ? ' Opens without internet too.' : ''}`;
function shareAnswer(b) {
const m = main().dataset, c = m.slug && packCode();
share({ title: `Is ${m.name} halal?`, text: m.tell + (c ? ' This is for the pack we read. Compare your pack\u2019s list with it.' : ''), url: m.slug ? at(`is/${m.slug}/${c ? `?n=${c}` : ''}`) : m.kind === 'code' ? location.href : ROOT }, t => brief(t,b));
}
let prompt = null, lastSeen = '';
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
function useful(what) {
if (what === lastSeen) return;
lastSeen = what;
store.set('used', store.get('used', 0) + 1);
}
function toHomeScreen() {
if (!SITE.FINAL_ADDRESS || INSTALLED || INSIDE) return null;
if (prompt) return { text: 'Add it to your home screen.', act: async () => { const p = prompt; prompt = null; p.prompt(); await p.userChoice; } };
if (IOS) return { text: /CriOS/.test(UA) ? 'Add it to your home screen: tap Share beside the address, then Add to Home Screen.' : /FxiOS|EdgiOS|OPT\//.test(UA) ? 'Add it to your home screen: open the menu, tap Share, then Add to Home Screen.'
: 'Add it to your home screen: tap Share, then Add to Home Screen. No Share button? Tap the three dots first.' };
if (/SamsungBrowser/.test(UA)) return { text: 'Add it to your home screen: open the menu, tap Add page to, then Home screen.' };
return ANDROID ? { text: 'Add it to your home screen: open the menu with the three dots, then tap Add to Home screen.' } : null;
}
function tip() {
const how = toHomeScreen(), seen = store.get('tip', 0), after = $$('.whatnow', main()).pop();
if (!how || !after || store.get('used', 0) < 2 || seen > 4) return;
store.set('tip', seen + 1);
const el = document.createElement('aside');
el.className = 'tip'; el.setAttribute('aria-label', 'Home screen');
el.innerHTML = `<b>Want it one tap away?</b><p>${how.text}</p><div class="btns"><button class="btn" type="button">${how.act ? 'No thanks' : 'Got it'}</button>${how.act ? '<button class="btn yes" type="button">Add it</button>' : ''}</div>`;
$('.btn', el).onclick = () => { store.set('tip', 9); el.remove(); };
if (how.act) $('.yes', el).onclick = () => { store.set('tip', 9); el.remove(); how.act(); };
after.after(el);
}
function homeScreenLine(el) {
const how = toHomeScreen();
if (!how || !el) return;
el.innerHTML = `Want it one tap away? ${how.text}${how.act ? ' <button class="btn" type="button">Add it</button>' : ''}`;
if (how.act) $('button', el).onclick = () => { el.hidden = true; how.act(); };
el.hidden = false;
}
let says = null, sheetFrom = null, sheetPage = '', sheetOut = null;
function closeSheet() { const d = $('#sheet'); sheetOut = null; if (d.open) d.close(); d.style.transform = ''; }
function raise(key, from, html, look = '', out = null) {
const d = $('#sheet');
if (!d.showModal) return false;
d.className = look; d.style.animation = d.style.transform = '';
d.innerHTML = html;
sheetFrom = from;
d.showModal();
sheetOut = out;
keepNotes();
try {
if (!history.state?.sheet) history.pushState({ ...history.state, sheet: key }, '');
sheetPage = location.href;
} catch (e) { }
$('#sheet-h').focus();
$('.sheet-in', d).scrollTop = 0;
return true;
}
async function sheet(key, from) {
const d = $('#sheet');
if (sheetPage || d.open) return;
try { says = says || await fetch(at(set.says)).then(r => { if (!r.ok) throw 0; return r.json(); }); }
catch (e) { if (from.isConnected) go(from.href); return; }
const x = says[key];
if (d.open || !from.isConnected) return;
if (!x) return go(from.href);
const html = `<div class="sheet-in"><h2 id="sheet-h" tabindex="-1"><mark>${esc(key.replace(/ \(.*/, ''))}</mark></h2><p>${esc(x[0])}</p>${x[1] ? `<p><strong>Can come from:</strong> ${esc(x[1])}</p>` : ''}
<h3>What halal groups say</h3><ul class="says">${x[2].map(([n, t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a> ${esc(t)}</li>`).join('')}</ul></div>
<div class="sheet-end"><button class="btn main wide" type="button">Close</button></div>`;
if (!raise(key, from, html)) return go(from.href);
$('.sheet-end button', d).onclick = dismissSheet;
}
function dismissSheet() {
if (!$('#sheet').open) return;
if (sheetOut) { const out = sheetOut; sheetOut = null; return out(dismissSheet); }
closeSheet();
if (sheetPage && history.state?.sheet) history.back();
}
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') dismissSheet(); });
$('#sheet').addEventListener('cancel', e => { e.preventDefault(); dismissSheet(); });
$('#sheet').addEventListener('close', () => {
if (sheetFrom?.isConnected && !$('#sheet').open) sheetFrom.focus({ preventScroll: true });
});
function flavors(names) {
const split = names.map(t => t.replace(/\([^)]*\)/g, ' ').match(/(?:& )?[\p{L}\d’'-]+/gu) || []), has = new Map(), out = [], used = new Set();
split.forEach((l, i) => l.forEach(x => has.set(x, (has.get(x) || new Set()).add(i))));
const key = x => [...(has.get(x) || [])].join();
const next = x => { const l = split.filter(a => a.includes(x)).map(a => a[a.indexOf(x) + 1]); return l.every(y => y === l[0]) && key(l[0]) === key(x) ? l[0] : ''; };
for (const x of split.flat()) {
if (used.has(x)) continue;
let words = x;
for (let on = x; on; on = next(on)) { if (on !== x) words += ` ${on}`; used.add(on); }
const n = has.get(x).size;
if (n > 1 && n < names.length) out.push([words.replace(/^& /, ''), [...has.get(x)]]);
}
return out.sort((a, b) => b[1].length - a[1].length).slice(0, 8);
}
function loadPicture(img) { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } }
const small = x => { if (x.dataset.big && !x.style.backgroundImage) x.style.backgroundImage = `url(${x.dataset.big.replace('.m.', '.s.')})`; };
function sharpen(pack) {
small(pack);
const large = new Image();
large.alt = '';
large.src = pack.dataset.big;
pack.removeAttribute('data-big');
large.decode().then(() => {
large.width = large.naturalWidth; large.height = large.naturalHeight;
pack.append(large);
pack.style.background = 'none';
if (pack.dataset.of) sharp.add(pack.dataset.of);
}, () => {});
}
function watchPictures(box = main()) {
const lazy = $$('img[data-src], [data-big]', box), load = x => (x.dataset.big ? sharpen(x) : loadPicture(x));
if (!lazy.length) return;
if (window.IntersectionObserver) {
const io = new IntersectionObserver(entries => entries.forEach(e => {
if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
}), { rootMargin: '140px' });
lazy.forEach(x => io.observe(x));
onLeave(() => io.disconnect());
} else lazy.forEach(load);
}
function picker() {
const eye = $('.eye'), slides = $$('.pick'), dots = $$('.pips i');
watchPictures();
if (slides.length < 2) return;
let i = 0, start, swiped = false;
function step(dir, remember = true) {
const last = slides[i], focused = document.activeElement === last;
last.hidden = true;
dots[i].classList.remove('active');
i = (i + dir + slides.length) % slides.length;
const now = slides[i];
loadPicture($('img', now));
now.hidden = false;
dots[i].classList.add('active');
if (focused) now.focus({ preventScroll: true });
if (remember) note({ pick: i });
if (remember && !calm() && eye.animate) {
$('.dial', eye).animate([{ transform: 'rotate(' + dir * -52 + 'deg)' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
now.animate([{ opacity: 0, transform: 'translateX(' + dir * 55 + 'px) scale(.78)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.92,.24,1.13)' });
}
}
const selected = history.state && history.state.pick;
if (selected > 0 && selected < slides.length) step(selected, false);
$('.prev').onclick = () => step(-1);
$('.next').onclick = () => step(1);
$('.aim').onkeydown = e => {
if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
};
eye.onpointerdown = e => {
if (!e.isPrimary || e.button !== 0 || eye.closest('.filming')) return;
start = e.clientX;
swiped = false;
slides[i].setPointerCapture(e.pointerId);
};
eye.ondragstart = e => e.preventDefault();
eye.onpointermove = e => {
if (start == null || !e.isPrimary || calm()) return;
const d = Math.max(-65, Math.min(65, e.clientX - start));
eye.style.setProperty('--drag', d + 'px');
eye.style.setProperty('--spin', d * .6 + 'deg');
};
eye.onpointercancel = eye.onpointerup = e => {
if (start == null || !e.isPrimary) return;
const d = e.clientX - start;
start = null;
eye.style.removeProperty('--drag');
eye.style.removeProperty('--spin');
if (e.type === 'pointerup' && Math.abs(d) > 32) { swiped = true; step(d < 0 ? 1 : -1); }
};
eye.onclick = e => { if (swiped && e.detail) e.preventDefault(); };
}
function home(o) {
picker();
const q = $('#q'), hits = $('#hits'), say = $('#qsay'), clear = $('.clear'), form = $('.find');
const cam = seeing = lens(o);
onLeave(() => { seeing = null; });
const asks = new URLSearchParams(location.search);
function numbers(on) {
main().classList.toggle('bynumber', on);
q.inputMode = on ? 'numeric' : 'search';
q.placeholder = on ? 'Numbers under the bars' : 'Snack name or barcode';
}
$('[data-letters]').onclick = () => { q.value = ''; numbers(false); run(); q.blur(); q.focus(); };
function search(on) {
if (main().classList.contains('searching') === on) return;
main().classList.toggle('searching', on);
if (on) form.insertAdjacentHTML('afterbegin','<h1 class="vh">Search by name or barcode</h1>');
numbers(!!o.numbers);
$$('.dock a').forEach(a => (a.dataset.tab === (on ? 'check' : 'scan') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (on) { cam.end(); scrollTo(0, 0); }
}
q.addEventListener('focus', () => {
if (main().classList.contains('searching')) return;
keepNotes();
try { history.pushState({ y: 0, in: 1, i: ++depth }, '', at('?find')); } catch (e) { }
search(true);
});
let timer, later, others = [], now = null;
const count = $('.numbers .count');
if (count && !calm() && window.IntersectionObserver) {
const end = +count.dataset.count, io = new IntersectionObserver(([x]) => {
if (!x.isIntersecting) return;
io.disconnect();
const from = performance.now(), step = t => {
const part = Math.min(1, Math.max(0, (t - from) / 1300));
count.textContent = Math.round(end * (1 - (1 - part) ** 4)).toLocaleString('en-US');
if (part < 1 && count.isConnected) requestAnimationFrame(step);
};
requestAnimationFrame(step);
});
io.observe(count);
onLeave(() => io.disconnect());
}
const links = () => $$('li:not([hidden]) > .tile, a.row, a.btn, .also a', hits);
const starts = (x, w) => { const its = plain(`${x.brand} ${x.name}`).split(' '); return w.every(t => its.some(i => i.startsWith(t))); };
const didYou = l => `Did you mean ${l.length > 1 ? 'one of these' : 'this one'}?`;
const typeIt = text => `href="${ROOT}label/" data-carry="${esc(text.slice(0, 60))}"`;
async function run(done, typed) {
const text = q.value.trim(), on = plain(text).length > 0;
clear.hidden = !q.value;
[$('.try'), $('.rest')].forEach(x => { x.hidden = on; });
hits.hidden = !on;
note({ q: q.value });
clearTimeout(timer); clearTimeout(later); say.textContent = '';
now = null;
if (!on) { hits.innerHTML = say.textContent = ''; others = []; return; }
if (text.length > 70 || text.split(',').length > 3) {
hits.innerHTML = `<div class="none"><p>${say.textContent = 'This looks like a whole ingredient list. We can answer that right away.'}</p><div class="btns"><a class="btn main" data-whole href="${ROOT}label/">Get the answer</a></div></div>`;
$('[data-whole]', hits).onclick = () => { try { sessionStorage.setItem('halal-or-nah label', q.value.trim()); } catch (e) { } };
return;
}
if (!finder) {
later = setTimeout(() => { hits.innerHTML = '<p class="soft">Getting the list</p>'; }, 250);
try { await index(); } catch (e) {
clearTimeout(later);
hits.innerHTML = '<p>The list did not load. Check your signal.</p><div class="btns"><button class="btn main" type="button">Try again</button></div>';
$('button', hits).onclick = () => run();
return;
}
clearTimeout(later);
if (q.value.trim() !== text) return;
}
if (/^[\d\s-]{6,}$/.test(text) || (done && /^[\d\s-]+$/.test(text))) return number(text, typed);
const w = finder.ask(text), { found, unsure, match, ours } = finder.listed(text, done);
const me = now = { text, w, ours, word: text.length > 2 ? wordHit(text) : null, near: null };
if (done && !match && !me.word && found.length) {
me.prompt = found.length > 1 && !unsure && found.some(x => finder.whole(x, text)) ? 'Which one are you holding?' : didYou(found);
if (unsure && !found.far) me.near = found;
}
others = others.filter(x => starts(x, w));
me.wait = true;
if (ours.length || others.length || me.word) show(); else later = setTimeout(() => { hits.innerHTML = '<p class="soft">Looking</p>'; }, 300);
if (done && (ours.length || me.word || me.near)) { clearTimeout(later); me.wait = false; return show(); }
const suggest = await loadNames().catch(() => null), ask = async (t, limit) => {
const got = suggest && await suggest(t, { limit }).catch(() => null), seen = new Set();
me.down = !got;
return (got || []).filter(x => !x.slug && x.barcode && !finder.byCode(x.barcode) && !finder.taken(x.barcode, `${x.brand} ${x.name}`) && !seen.has(plain(x.name)) && seen.add(plain(x.name)));
};
const got = text.length === 1 ? [] : await ask(w.join(' '), 24);
if (now !== me) return;
others = got; me.wait = false;
if (others.length && found.length && found.close && !others.some(x => starts(x, w))) { me.ours = found; me.prompt = didYou(found); }
else if (found.far && others.length) me.prompt = '';
else if (!ours.length && !me.word && others[0]?.slip) me.prompt = didYou(others);
if (others.length) loadAuto().catch(() => {});
if (!ours.length && !others.length && !me.word) {
const near = found.far ? [...found] : [...found, ...finder.near(text)], last = w[w.length - 1], less = [];
for (let k = 1; k < 4 && last.length - k > 2; k++) less.push([...w.slice(0, -1), last.slice(0, -k)].join(' '));
if (w.length > 1) less.push(...w.filter(x => x.length > 3).sort((a, b) => b.length - a.length));
let far = [];
for (const t of less) if (!far.length && near.length < 4) far = await ask(t, 6);
if (now !== me) return;
me.near = [...near.filter((x, i) => near.indexOf(x) === i).slice(0, far.length ? 3 : 6), ...far];
me.near.down = me.down;
if (found.far || me.near.length === 1) me.prompt = didYou(found.far ? found : me.near);
}
clearTimeout(later);
show();
}
function bold(name, w) {
return name.split(/(\s+|[-/(])/).map(p => {
const t = plain(p).replace(/ /g, ''), hit = w.filter(x => t.startsWith(x)).sort((a, b) => b.length - a.length)[0];
if (!hit) return esc(p);
let n = 0, i = 0;
while (i < p.length && n < hit.length) n += plain(p[i++]).replace(/ /g, '').length;
return `<strong>${esc(p.slice(0, i))}</strong>${esc(p.slice(i))}`;
}).join('');
}
const hint = (x, w) => `<li><a class="row sug" href="${ROOT}code/?n=${x.barcode}${x.differs ? '&amp;differs' : ''}">${mini(CODE)}<span class="txt"><span class="n">${bold(x.name, w)}</span><i>Automatic answer</i></span></a></li>`;
const maker = it => it.brand.replace(/ \(.*/, ''), bare = it => { const t = it.name.replace(maker(it), '').replace(/\s+/g, ' ').trim(); return /[A-Za-z]/.test(t.replace(/\(.*?\)/g, '')) ? t : it.name; };
const unit = l => (l.every(x => x.kind === 'chips' && x.brand !== 'Pringles') ? 'bag' : l.every(x => x.kind === 'drinks') ? 'drink' : l.every(x => x.kind === 'fast-food') ? 'dish' : 'pack');
const some = (n, u) => `${n} ${u}${n === 1 ? '' : u === 'dish' ? 'es' : 's'}`;
const photo = it => (big => `<span class="pk" style="--r:${it.wide};--z:${Math.round(100 * Math.hypot(1, 1 / it.wide))}%${sharp.has(it.slug) ? `"><img src="${big}" width="150" height="160" decoding="sync" alt="">` : `;background-image:url(${ROOT}${it.pic})" data-big="${big}" data-of="${it.slug}">`}</span>`)(ROOT + it.pic.replace('.s.', '.m.'));
const stand = (l, say, last) => `<ul class="facing">${l.map((it, i) => `<li data-i="${i}"><a class="tile" href="${ROOT}is/${it.slug}/"><span class="spot">${it.pic ? photo(it) : picOf(it)}</span><b><span>${say(it)}</span></b></a></li>`).join('')}${last ? `<li class="notit"><a class="tile" href="${ROOT}scan/"><span class="spot">${CODE}</span><b>Not your ${last}? Scan the barcode.</b></a></li>` : ''}</ul>`;
let words = [];
function shelves(l, all) {
const own = new Map(), total = it => finder.items.filter(x => x.brand === it.brand);
for (const it of l) {
const many = total(it).length > 1 && (l.filter(x => x.brand === it.brand).length > 1 || l.every(x => x.brand === it.brand)), k = many ? it.brand : '';
own.set(k, [...(own.get(k) || []), it]);
}
words = [];
let left = all ? 99 : 12, out = [];
for (const [k, packs] of own) {
if (left < 1) break;
const on = k ? packs : packs.slice(0, Math.max(left, 4)), u = unit(on), whole = k ? total(packs[0]).length : 0;
left -= on.length;
const f = k && on.length > 6 ? flavors(on.map(bare)) : [];
words.push(f);
out.push([on, u, `<section class="aisle"><h2>${k ? `<b>${esc(maker(packs[0]))}</b> ` : ''}<span>${k ? `${whole > on.length ? `${on.length} of the ${some(whole, u)}` : some(whole, u)} we checked` : on.length === 1 ? 'We checked this one' : `${own.size > 1 ? `${on.length} more ${some(on.length, u).split(' ')[1]}` : some(on.length, u)} we checked`}</span></h2>${
f.length ? `<div class="narrow" role="group" aria-label="Only the ${u}s with">${[`All ${on.length}`, ...f.map(x => x[0])].map((x, i) => `<button type="button" data-word="${words.length - 1},${i - 1}" aria-pressed="${!i}">${esc(x)}</button>`).join('')}</div>` : ''}`,
it => (k && bare(it) !== it.name ? `<span class="vh">${esc(maker(it))} </span>${nm(bare(it))}` : nm(it.name))]);
}
const count = out.reduce((n, x) => n + x[0].length, 0);
return { count, html: out.map(([on, u, head, say], i) => `${head}${stand(on, say, i === out.length - 1 && u)}</section>`).join('') };
}
const lookUp = text => `${ROOT}code/?q=${encodeURIComponent(text.slice(0, 80))}`;
function room() {
const v = window.visualViewport, one = $('.sug', hits), h = one && one.offsetHeight || 66;
if (!v || document.activeElement !== q) return 6;
return Math.max(3, Math.min(6, Math.floor((v.offsetTop + v.height - hits.getBoundingClientRect().top - 40) / h)));
}
let drawn = '', quiet;
const put = html => { hits.innerHTML = html; clearTimeout(quiet); quiet = setTimeout(() => watchPictures(hits), 320); };
function show() {
if (!now) return;
const { text, w, ours, word, near } = now, mine = near ? near.filter(x => x.slug) : ours, rest = near ? near.filter(x => !x.slug) : others, first = mine[0] || rest[0];
const packs = mine.length ? (near ? { count: mine.length, html: stand(mine, x => nm(x.name)) } : shelves(mine, now.all)) : { count: 0, html: '' }, auto = rest.slice(0, packs.count ? 6 : room() - (word ? 1 : 0));
const html = (near ? `<p class="which" tabindex="-1">${now.prompt || (near.length ? `Nothing is called <strong>${esc(text)}</strong>. Close names:` : near.down ? 'No signal right now, so we can only search the snacks we have checked ourselves.' : `We know no snack called <strong>${esc(text)}</strong>. We can look it up for you.`)}</p>` : now.prompt ? `<p class="which" tabindex="-1">${now.prompt}</p>` : '')
+ (word ? `<ul class="rows sugs"><li><a class="row sug" href="${ROOT}words/?word=${word.id}"><span class="txt"><span class="n"><mark${word.level === 1 ? '' : ' class="look"'}>${esc(word.word)}</mark></span><i class="soft">${esc(word.line)}</i></span></a></li></ul>` : '')
+ packs.html + (mine.length > packs.count ? `<p class="also"><button class="btn" type="button" data-all>All ${mine.length} we have checked</button></p>` : '')
+ (auto.length ? `${packs.count ? '<h2 class="others">Not read by us yet</h2>' : ''}<ul class="rows sugs">${auto.map(x => hint(x, w)).join('')}</ul>` : '')
+ (near ? `${near.length ? `<p class="soft">${near.length === 1 ? 'If not, we' : 'We'} haven’t checked ${esc(text)} yet.</p>` : ''}<div class="btns after">${near.down ? '' : `<a class="btn main wide" href="${lookUp(text)}">Look it up for me</a>`}<a class="btn${near.down ? ' main' : ''}" href="${ROOT}scan/">Scan the barcode</a><a class="btn" ${typeIt(text)}>Type its list</a><a class="btn" href="${askUrl({name:text})}">Ask us</a></div>`
: now.wait ? '' : `<p class="also">Not here? <a href="${lookUp(text)}">Look it up</a>${packs.count ? '' : ` or <a href="${ROOT}scan/">scan the barcode</a>`}.</p>`);
if (html !== drawn || !hits.firstElementChild) { put(html); drawn = html; }
clearTimeout(timer);
timer = setTimeout(() => {
const n = packs.count + auto.length;
say.textContent = near ? `We haven’t checked ${text} yet.${n ? ` ${n} close names are listed.` : ''}${near.down ? ' No signal.' : ' We can look it up for you.'}` : first ? `${n} ${n === 1 ? 'guess' : 'guesses'}. First: ${first.name}, ${first.slug ? 'we checked this one' : 'automatic answer'}.` : '';
}, 700);
}
hits.addEventListener('click', e => {
const b = e.target.closest('button');
if (!b || !hits.contains(b)) return;
if ('all' in b.dataset) { const n = $$('.tile', hits).length - 1; now.all = true; show(); ($$('.tile', hits)[n] || q).focus({ preventScroll: true }); }
if (b.dataset.word) {
const [on, i] = b.dataset.word.split(',').map(Number), fit = i < 0 ? null : words[on][i][1], shelf = b.closest('.aisle');
$$('.narrow button', shelf).forEach(x => x.setAttribute('aria-pressed', x === b));
$$('[data-i]', shelf).forEach(x => { x.hidden = !!fit && !fit.includes(+x.dataset.i); });
say.textContent = `${$$('[data-i]:not([hidden])', shelf).length} listed.`;
}
});
hits.addEventListener('touchmove', () => { if (document.activeElement === q) q.blur(); }, { passive: true });
function number(text, typed) {
const digits = text.replace(/\D/g, '').length, whole = gtin(text);
if (typed && whole && digits > 11) later = setTimeout(() => { if (q.isConnected && q.value.trim() === text) $('.tile, .rows a.row', hits).click(); }, digits > 12 ? 60 : 450);
const code = gtin(text), it = code && finder.byCode(code);
if (it) { put(it.loose.includes(code) ? `<ul class="rows sugs">${row(it, { code })}</ul>` : shelves([it]).html); say.textContent = it.loose.includes(code) ? `${it.name}. Check this pack: we have not compared its list with ours.` : `${it.name}. We checked this one.`; }
else if (code) { hits.innerHTML = `<ul class="rows sugs"><li><a class="row sug" data-number href="${ROOT}code/?n=${code}">${mini(CODE)}<span class="txt"><span class="n">Barcode <strong>${plainCode(code)}</strong></span><i>Automatic answer</i></span></a></li></ul>`; say.textContent = 'We have not checked this barcode ourselves yet. Press Enter for the automatic answer.'; }
else {
const n = text.replace(/\D/g, '').length;
hits.innerHTML = `<p class="soft">${n < 8 || (n > 8 && n < 12) ? `That is ${n} numbers. Packs have 12 or 13, small packs 8.` : 'One of these numbers is off. Compare them with the pack once more.'}</p>`;
say.textContent = '';
}
}
form.onsubmit = async e => {
e.preventDefault();
const typed = q.value;
await run(true);
if (!q.isConnected || q.value !== typed) return;
const first = $('[data-whole], .tile, .rows a.row', hits), stop = $('.which', hits);
if (first && !stop) return first.click();
if (!first && /^[\d -]*$/.test(typed)) {
hits.hidden = false;
if (typed.replace(/\D/g, '').length < 6) hits.innerHTML = '<p class="soft">Type the numbers under the bars. Packs have 12 or 13, small packs 8.</p>';
say.textContent = hits.innerText;
return;
}
q.blur();
if (stop) stop.focus({ preventScroll: true });
};
const fit = () => { if (!$('.tile', hits)) show(); };
if (window.visualViewport) { visualViewport.addEventListener('resize', fit); onLeave(() => visualViewport.removeEventListener('resize', fit)); }
q.oninput = () => run(false, true);
clear.onclick = () => { q.value = ''; run(); q.focus(); };
form.onkeydown = e => {
const l = links(), i = l.indexOf(document.activeElement);
if (e.key === 'ArrowDown' && l.length) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
else if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); if (i) l[i - 1].focus(); else q.focus(); }
else if (e.key === 'Escape') { e.preventDefault(); if (q.value) { q.value = ''; run(); q.focus(); } else $('.exit-search').click(); }
};
q.addEventListener('focus', () => loadNames().catch(() => { }));
const start = (o.back || o.first) && history.state && history.state.q || asks.get('q') || (o.first ? q.value : '');
if (start) { q.value = start; search(true); run(); }
else if (o.find || asks.has('find')) { search(true); if (o.find || o.first) q.focus(); }
else if (o.scan || window.early || (o.back && history.state && history.state.cam)) cam.begin();
else if (!o.back && (INSTALLED || keyOf(location) === 'scan/')) cam.again();
window.early = 0;
homeScreenLine($('#home-tip'));
}
function wordHit(text) {
const f = findWords(text);
return f.length && f[0].text.length >= text.trim().length - 1 ? f[0] : null;
}
function replay(m) {
if (calm()) return;
const again = () => {
if (calm()) return;
m.classList.remove('fresh');
void m.offsetWidth;
m.classList.add('fresh');
};
if (m.dataset.kind === 'answer') { $('.stage', m).onclick = again; return; }
const b = document.createElement('button');
b.className = 'replay';
b.type = 'button';
b.innerHTML = '<span class="vh">Replay the reveal</span>';
$('.stage', m).append(b);
b.onclick = again;
}
function answer(o) {
watchPictures();
paintSave();
const m = main(), scanned = inHand(m.dataset.slug), touch = () => $$('.grabs .pk', m).forEach(small);
addEventListener('pointerdown', touch, { once: true, passive: true });
onLeave(() => removeEventListener('pointerdown', touch));
if (!m.classList.contains('uncompared')) replay(m);
if (o.first && document.fonts) document.fonts.ready.then(() => { if (m.isConnected && scrollY < 9) window.seat(m); });
if (o.back) return;
const c = packCode(), slug = m.dataset.slug, word = m.dataset.answer !== 'halal' && $('.marked dt mark', m), num = c || scanned;
jot({ slug, name: m.dataset.name, a: c ? 'pack' : m.dataset.answer, w: word ? word.textContent : '', to: `is/${slug}/${c ? `?n=${c}` : ''}`, ...(num && { code: num }) });
useful(slug);
tip();
if (!m.classList.contains('uncompared')) m.classList.add('fresh');
}
let scanModule = null;
const loadScan = () => scanModule || (scanModule = import(at(set.scan)).catch(e => { scanModule = null; throw e; }));
const BROWSER = IOS ? 'Safari' : 'Chrome', HERE = location.host + new URL(ROOT).pathname.replace(/\/$/, '');
let camera = false;
const allowed = async () => {
if (camera) return true;
try { return (await navigator.permissions.query({ name: 'camera' })).state === 'granted'; } catch (e) { return false; }
};
const AGAIN = ['The camera stayed off', 'Tap Try again, then Allow. No picture leaves your phone.', [], 1];
function whyNot(x, quick) {
if (INSIDE && x !== 'busy' && x !== 'photo' && x !== 'broken') return [`The camera doesn\u2019t open inside ${INSIDE}`, 'Type the name of your snack below. That works right here.', [], 0, 1];
if (x === 'denied') {
if (IOS && INSTALLED) return quick ? ['The camera is off', 'Three taps turn it on:', ['Close this page all the way', 'Open it again from your home screen', 'Tap Scan a barcode, then Allow'], 0] : AGAIN;
const own = UA.match(/CriOS|FxiOS|EdgiOS/);
if (own) return ['The camera is off', 'Turn it on for this browser:', ['Open the Settings of your iPhone', `Tap Apps, then ${{ CriOS: 'Chrome', FxiOS: 'Firefox', EdgiOS: 'Edge' }[own[0]]}`, 'Turn Camera on and come back'], 1];
if (!quick) return AGAIN;
if (IOS) return ['The camera is off', 'Turn it on for this page:', ['Tap the button left of the address', 'Tap Website Settings, then Camera', 'Choose Allow and come back'], 1];
if (ANDROID) return ['The camera is off', 'Turn it on for this page:', ['Tap the sign left of the address', 'Tap Permissions, then Camera', 'Choose Allow and come back'], 1];
return ['The camera is off', 'Allow it beside the address, then try again.', [], 1];
}
if (x === 'no-camera') return ['We found no camera', 'Type the name or the barcode number below.', [], 0];
if (x === 'busy') return ['The camera is busy', 'Another app or page is using it. Close that one, then try again.', [], 1];
if (x === 'photo') return ['No barcode in that photo', 'Get close, so the bars fill the picture, and keep it sharp.', [], 0];
if (x === 'broken') return ['We could not open that photo', 'Try another one, or type the name below.', [], 0];
if (x === 'load') return ['The scanner did not load', navigator.onLine === false ? 'You have no signal. Typing the name works without it.' : 'Check your signal, then try again.', [], 1];
return [`This browser can\u2019t open the camera`, 'Type the name of your snack below. That works right here.', [], 0, 1];
}
function lens(o) {
const box = $('.lens'), eye = $('.eye', box), video = $('video', box), pane = $('canvas', box), say = $('#scan-say'), light = $('[data-light]', box), stop = $('[data-stop]', box), photo = $('#photo'), help = $('.help', box), starts = $$('[data-start]', box);
let s = null, on = false, asking = 0, gone = false, later = [], since = 0, turn = 0;
const hush = () => later.splice(0).forEach(clearTimeout);
const tell = (head, text) => { say.innerHTML = `${head}${text ? `<span>${text}</span>` : ''}`; };
const seat = () => {
const r = eye.parentNode.getBoundingClientRect(), frame = box.getBoundingClientRect();
if (!r.width) return;
box.style.setProperty('--cx', `${Math.round(r.left + r.width / 2 - frame.left)}px`);
box.style.setProperty('--cy', `${Math.round(r.top + r.height / 2 - frame.top)}px`);
box.style.setProperty('--aim', `${eye.offsetWidth}px`);
};
function state(name) {
const a = eye.getBoundingClientRect(), was = box.dataset.state;
if (was === name) return;
box.dataset.state = name; box.classList.remove('slow');
box.classList.toggle('stuck', name === 'off');
main().classList.toggle('filming', /^(asking|on|found)$/.test(name));
help.hidden = name !== 'off';
const b = eye.getBoundingClientRect();
if (Math.abs(a.width - b.width) > 2 && a.width && b.width && !calm() && eye.animate) eye.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,.84,.3,1)' });
if (name === 'on' || name === 'asking') seat();
}
const mirror = () => {
const pen = pane.getContext('2d');
let last = 0;
cancelAnimationFrame(turn);
if (!pen) return;
const step = t => {
if (gone || !on || box.dataset.state !== 'on') return;
turn = requestAnimationFrame(step);
const vw = video.videoWidth, vh = video.videoHeight;
if (t - last < 30 || video.readyState < 2 || !vw || !vh) return;
last = t;
const d = Math.min(devicePixelRatio || 1, 2), k = Math.min(1, Math.max(pane.clientWidth * d / vw, pane.clientHeight * d / vh));
const w = Math.max(1, Math.round(vw * k)), h = Math.max(1, Math.round(vh * k));
if (pane.width !== w || pane.height !== h) { pane.width = w; pane.height = h; }
pen.drawImage(video, 0, 0, w, h);
};
turn = requestAnimationFrame(step);
};
const found = r => {
if (gone) return;
if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(40);
if (box.dataset.state !== 'on') return open(r.code13);
hush(); state('found'); tell('Got it'); video.pause();
setTimeout(open, Math.max(calm() ? 0 : 220, 800 - (performance.now() - since)), r.code13);
};
const open = async code => {
if (gone || box.dataset.state === 'idle') return;
note({ cam: 0 });
end(true);
try { await index(); } catch (e) { }
if (gone || box.dataset.state === 'idle') return;
const it = finder && finder.byCode(code);
if (it) hold(it.slug, code);
go(at(it ? `is/${it.slug}/${it.loose.includes(code) ? `?n=${code}` : ''}` : `code/?n=${code}`), { landed: true });
};
const end = keep => {
on = false; hush();
if (s) s.stop();
s = null; light.setAttribute('aria-pressed', false);
if (!keep && box.dataset.state !== 'off') state('idle');
};
onLeave(() => { gone = true; end(true); });
function stuck(x) {
end(true);
const [head, text, steps, again, out] = whyNot(x, performance.now() - asking < 450);
help.innerHTML = `<h2 tabindex="-1">${head}</h2><p>${text}</p>${steps.length ? `<ol>${steps.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join('')}</ol>` : ''}
<div class="btns">${again ? '<button class="btn main" type="button" data-again>Try again</button>' : ''}${out && ANDROID ? `<a class="btn main" href="intent://${location.host}${new URL(ROOT).pathname}#Intent;scheme=https;package=com.android.chrome;end">Open in Chrome</a>` : ''}<label class="btn" for="photo">${icon('photo')}<span>${x === 'photo' || x === 'broken' ? 'Try another photo' : 'Use a photo of the barcode'}</span></label></div>
${out ? `<p class="else">For the camera, open this page in ${BROWSER}:</p><div class="copy"><span translate="no">${HERE}</span><button class="btn" type="button" data-copy-address>Copy</button></div>` : ''}`;
if (again) $('[data-again]', help).onclick = begin;
if (out) $('[data-copy-address]', help).onclick = async e => { const b = e.currentTarget; b.textContent = await copy(location.protocol + '//' + HERE) ? 'Copied' : 'Hold to copy'; setTimeout(() => { if (b.isConnected) b.textContent = 'Copy'; }, 2500); };
state('off');
note({ cam: 0 });
$('h2', help).focus({ preventScroll: true });
scrollTo(0, 0);
}
const ask = () => tell('We need your camera to read the barcode.', 'No picture leaves your phone.');
async function begin() {
if (on || gone) return;
on = true;
if (scrollY) scrollTo(0, 0);
pane.width = 0;
tell('Opening the camera'); state('asking');
let m;
const [mod, yes] = await Promise.all([loadScan().catch(() => null), allowed()]);
if (gone || !on) return;
if (!mod) return stuck('load');
m = mod;
if (!yes) { ask(); await new Promise(r => setTimeout(r, 900)); }
if (gone || !on) return;
const h = await m.startScanner({
video,
onCode: found,
onState: x => {
if (gone || !on || x === 'stopped' || x === 'slow') return;
if (x === 'asking') asking = performance.now();
else if (x === 'running') {
camera = true;
state('on'); since = performance.now(); mirror(); tell('Hold the barcode inside the ring'); note({ cam: 1 }); torch();
hush();
later = [setTimeout(() => loadAuto().catch(() => {}), 500),
setTimeout(() => { box.classList.add('slow'); tell('Can\u2019t read it yet', s && s.hasTorch ? 'Go a little closer, or turn on the light.' : 'Go a little closer and find more light. Tilt a shiny bag.'); seat(); }, 6000),
setTimeout(() => tell('Still nothing?', 'Type the numbers under the bars instead.'), 14000)];
}
else stuck(x);
},
});
if (gone || !on) { h.stop(); return; }
s = h;
torch();
}
const torch = () => { const has = !!(s && s.hasTorch); light.hidden = !has; light.parentNode.classList.toggle('torch', has); seat(); };
starts.forEach(b => { b.onclick = begin; });
stop.onclick = () => { end(); tell('Stopped'); $('#heard').textContent = 'Stopped'; note({ cam: 0 }); starts[starts.length - 1].focus({ preventScroll: true }); };
light.onclick = () => { const v = light.getAttribute('aria-pressed') !== 'true'; light.setAttribute('aria-pressed', v); if (s) s.torch(v); };
$('.barcode-photo', box).onclick = () => photo.click();
photo.onchange = async () => {
const f = photo.files[0];
photo.value = '';
if (!f) return;
end(true); state('asking'); tell('Reading the photo');
let r;
try { r = await (await loadScan()).decodeFile(f); } catch (e) { if (!gone && box.dataset.state === 'asking') stuck('broken'); return; }
if (gone || box.dataset.state !== 'asking') return;
if (r) found(r); else stuck('photo');
};
addEventListener('resize', seat); onLeave(() => removeEventListener('resize', seat));
return { begin, end, again: () => allowed().then(yes => { if (yes && !gone && !on && !main().classList.contains('searching')) begin(); }) };
}
const AT_START = SITE.FREE_START ?? 3, PER_DAY = SITE.FREE_A_DAY ?? 1;
const phoneDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const longDay = d => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const proCookie = () => { const m = document.cookie.match(/(?:^|; )pro=(\d{4}-\d\d-\d\d)~([0-9a-f.]*)/); return m ? { until: m[1], used: m[2].split('.').filter(Boolean) } : null; };
const proKept = () => { const a = store.get('pro', null), b = proCookie(); return !a || (b && b.until > a.until) ? b : a; };
const pro = () => { const p = proKept(); return p && p.until >= phoneDay() ? p : null; };
const tally = () => { const a = store.get('auto', null) || {}; return { first: 0, used: 0, seen: [], ...(!a.keys ? a : a.keys.length < AT_START ? { first: a.keys.length, seen: a.keys } : { first: AT_START, day: a.day, used: PER_DAY, out: a.day, seen: a.keys }) }; };
if ((store.get('auto', null) || {}).keys) { store.set('auto', tally()); window.chips(); }
const mayAnswer = key => !!pro() || tally().seen.includes(key) || window.free().left > 0;
function count(key) {
const a = tally(), day = phoneDay();
if (a.seen.includes(key)) return;
a.seen = [key, ...a.seen].slice(0, 400);
if (pro()) { }
else if (a.first < AT_START) { if (++a.first === AT_START) { a.out = a.day = day; a.used = PER_DAY; } }
else { a.used = (a.day === day ? a.used : 0) + 1; a.day = day; }
store.set('auto', a);
window.chips();
}
const usedUp = () => (window.free().out ? `Your ${AT_START} free checks are used.` : PER_DAY === 1 ? 'Today\u2019s free check is used.' : `Today\u2019s ${PER_DAY} free checks are used.`);
const kept = () => store.get('lists', []);
function keepList(o) { store.set('lists', [o, ...kept().filter(x => x.code !== o.code)].slice(0, 40)); }
let paperRoll = [];
const idOf = x => x.slug || x.code, YOURS = 'Your list';
const HAND = 'halal-or-nah hand', hold = (slug, n) => { try { sessionStorage.setItem(HAND, `${slug} ${n}`); } catch (e) { } };
const inHand = slug => { try { const [s, n] = (sessionStorage.getItem(HAND) || '').split(' '); sessionStorage.removeItem(HAND); return s === slug ? n : ''; } catch (e) { return ''; } };
const cart = () => [].concat(store.get('cart', paperRoll)).filter(x => x && idOf(x) && x.name && x.day && (x.a || Date.now() - new Date(`${x.day}T00:00`) < 7 * 864e5));
const waiting = () => cart().filter(x => !x.a);
function keepCart(all) { paperRoll = all.slice(0, 40); store.set('cart', paperRoll); window.chips(); }
function jot(x) {
const twin = y => idOf(y) === idOf(x) || (!y.slug && !x.slug && !x.text && y.a === (x.a || '') && plain(y.name) === plain(x.name));
const { code, size } = cart().find(twin) || {};
keepCart([{ ...(code && { code }), ...(size && { size }), ...x, day: phoneDay() }, ...cart().filter(y => !twin(y))]);
}
{
const w = store.get('waiting', null);
if (w && w.to && w.day) { jot({ code: w.code || (w.text ? keyOfText(w.text) : `name ${plain(w.name)}`), name: w.name || YOURS, a: '', to: w.to, ...(w.text && { text: w.text, sure: w.sure }) }); store.set('waiting', null); }
}
let roll = null, seeing = null, rests = false;
const loadRoll = onDemand('a/receipt.97c6d755c2.js', m => (roll = m.makeRoll({ $, $$, esc, nm, icon, at, calm, barsOf, SAY, SIGN, YOURS, idOf, cart, raise, pro, getPro, price: priceLine, plainCode, home: 'halalornah.com', day: phoneDay, get finder() { return finder; }, dismiss: dismissSheet,
share: (d, b) => share(d, t => { t.setAttribute('role', 'status'); $$('.said', b.parentNode).forEach(x => x.remove()); b.after(t); }),
free: () => !!pro() || window.free().left > 0, open: openLine, take: takeAlong,
camera: () => { const b = main().matches('.start') && $('[data-start]'); if (!b) return false; const on = rests || main().matches('.filming'); dismissSheet(); if (!on) b.click(); return true; } })));
async function pull(from) {
if (sheetPage || $('#sheet').open) return;
if (!cart().length) return go(at('scan/'));
await Promise.all([loadRoll(), index().catch(() => {})]).catch(() => {});
if (!roll || !from || !from.isConnected || $('#sheet').open) return;
const cam = main().matches('.filming') && seeing;
if (cam) { rests = true; cam.end(true); $('#sheet').addEventListener('close', () => { rests = false; if (seeing === cam) cam.begin(); }, { once: true }); }
roll.pull(from);
}
function takeAlong(x) { try { sessionStorage.setItem('halal-or-nah label', x.text); } catch (e) { giveBack = x.text; } }
function openLine(x) {
if (!mayAnswer(x.code)) return go(at('pro/?full'));
if (x.text) { takeAlong(x); carried = x.name === YOURS ? '' : x.name; }
go(at(x.to));
}
const offer = o => { const m = main(); loadAuto().catch(() => {}); return Promise.race([Promise.all([loadRoll(), loadPro()]).catch(() => {}), new Promise(r => setTimeout(r, 1500))]).then(() => { if (main() === m) go(at('pro/?full'), o); }); };
const listOf = f => (f.ingredients || '').replace(/^(?:ingredients?|made of)\s*:\s*/i, '').trim(), frontOf = f => [f.brand, f.name].filter(Boolean).join(' ');
const answerOf = (engine, f) => (f ? engine.autoAnswer(listOf(f), frontOf(f), { whole: f.source !== 'look' || !!f.whole }) : { answer: null });
const keepFood = (code, f, name, size) => keepList({ code, name: f.name, brand: f.brand, title: name, size, ingredients: f.ingredients, source: f.source, date: f.date, ...(f.from ? { from: f.from, whole: f.whole } : {}) });
const keyWord = r => (r.deciders[0] && GO[r.answer] !== 'halal' ? r.deciders[0].word : '');
async function workOut(x) {
const engine = await loadAuto().catch(() => null), own = finder && /^\d{13}$/.test(x.code) && finder.byCode(x.code);
let y = null;
if (own) y = { slug: own.slug, code: x.code, name: own.name, a: own.loose.includes(x.code) ? 'pack' : own.answer, w: own.answer === 'halal' ? '' : own.marks[0] || '', to: `is/${own.slug}/${own.loose.includes(x.code) ? `?n=${x.code}` : ''}`, day: x.day };
else if (engine && x.text) { const r = engine.autoAnswer(x.text, x.front || (x.name === YOURS ? '' : x.name), { whole: !!x.sure }); if (r.answer) y = { ...x, a: GO[r.answer], w: keyWord(r) }; }
else if (engine) {
let f = /^\d{13}$/.test(x.code) ? await engine.foodByBarcode(x.code, { own: true }) : null, r = answerOf(engine, f);
if (!r.answer) { f = kept().find(k => k.code === x.code); r = answerOf(engine, f); }
if (r.answer) { const c = f.title ? f : engine.cleanName(f.name, f.brand); keepFood(x.code, f, f.title || c.name, c.size); y = { ...x, ...(c.size && { size: c.size }), a: GO[r.answer], w: keyWord(r) }; }
}
if (!y || !pro()) return null;
if (!y.slug) count(x.code);
keepCart(cart().map(z => (idOf(z) === idOf(x) ? y : z)));
return y;
}
function onDemand(file, make) {
let got = null, tries = 0;
const load = () => got || (got = import(at(set[file] || file) + (tries ? `?${tries}` : '')).then(make).catch(e => { got = null; tries++; throw e; }));
load.forget = () => { got = null; };
return load;
}
const loadAuto = onDemand('auto', m => m.makeAuto(findWords, gtin, plain));
const loadNames = onDemand('names', m => { const f = m.makeSuggest(plain); f.ours = () => (finder ? finder.items : []); return f; });
const keyOfText = t => 'list ' + short(t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
const utf = t => new TextEncoder().encode(t), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async t => hex(await crypto.subtle.digest('SHA-256', utf(t)));
const slow = async t => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: utf('halalornah'), iterations: 200000 }, await crypto.subtle.importKey('raw', utf(t), 'PBKDF2', false, ['deriveBits']), 256)).slice(0, 16);
const keepPro = p => {
store.set('pro', p);
document.cookie = `pro=${p.until}~${p.used.join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
};
const ROLL = 45;
async function overCodes() {
const r = await fetch(at('ended.json'), { cache: 'no-store' });
if (!r.ok) throw new Error(r.status);
const all = await r.json();
if (all.v !== 1) throw new Error(all.v);
return all.ended;
}
function rolled(p, over) {
const ends = p.used.some(k => !over[k]) ? '' : p.used.map(k => over[k]).sort().pop() || '', d = new Date();
d.setDate(d.getDate() + ROLL);
return { ...p, until: ends || phoneDay(d), ends, asked: phoneDay() };
}
async function askAgain() {
const due = () => { const p = proKept(); return SITE.PRO_RENEWS && p && p.used && p.used.length && p.asked !== phoneDay() ? p : null; };
if (!due()) return false;
let over;
try { over = await overCodes(); } catch (e) { return false; }
const p = due();
if (!p) return false;
keepPro(rolled(p, over));
window.chips();
return true;
}
const showCode = c => (/^[YM][0-9A-F]{10}$/.test(c) ? `${c[0]}-${c.slice(1, 6)}-${c.slice(6)}` : c);
async function useCode(typed) {
const all0 = String(typed).toUpperCase().replace(/[^A-Z0-9]/g, ''), raw = (all0.match(/[YM][0-9A-FOIL]{10}$/) || all0.match(/[YM][0-9A-FOIL]{10}/) || [all0])[0], code = raw.replace(/O/g, '0').replace(/[IL]/g, '1');
if (!code) return { wrong: 'Type the code from your email.' };
let key, hand;
try { key = await slow(code); hand = await sha(`halalornah:${raw}`); }
catch (e) { return { wrong: 'This browser cannot check a code. Open the page in Safari or Chrome.' }; }
const old = proKept(), used = (old && old.used) || [];
if (used.includes(key) && !SITE.PRO_RENEWS) return old.until >= phoneDay() ? { until: old.until } : { wrong: `This code ran until ${longDay(old.until)}.` };
const own = (SITE.PRO_CODES || []).find(x => x.hash && x.hash.length > 15 && (hand.startsWith(x.hash) || key === x.hash));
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
if (SITE.PRO_RENEWS) {
let over = null;
try { over = await overCodes(); } catch (e) { }
if (over && over[key] && over[key] < phoneDay()) return { wrong: `This code ran until ${longDay(over[key])}.` };
const p = rolled({ used: [...used.filter(k => k !== key), key], code: showCode(code) }, over || {});
if (!over) p.asked = '';
keepPro(p);
return { until: p.until, ends: p.ends };
}
const d = old && old.until > phoneDay() ? new Date(`${old.until}T12:00`) : new Date();
d.setDate(d.getDate() + days);
const p = { until: phoneDay(d), used: [...used, key], code: showCode(code) };
keepPro(p);
return { until: p.until };
}
const SHAPE = SITE.RING, TAU = Math.PI * 2;
const NOT_FOOD = /^\s*(?:contains?\s*:|(?:may|might) (?:also )?contain|contains (?:milk|soy|wheat|eggs?|peanuts?|tree nuts?|almonds?|coconut)\b(?! ?fat| ?powder| ?solids| ?oil)|allergen|manufactured|made (?:in|on)|produced|processed (?:in|on)|packaged|packed|distributed)/i;
const STAR = /^\s*\*+ ?(?:(?:(?:certified )?organic(?:ally)?(?: ingredients?| produced| grown)?|dried|dehydrated|non[- ]?gmo)\s*$|ingredients? (?:not|in)|one of|rainforest|fair ?trade|certified|adds?|trivial|dietary|refers|denotes|indicates|means|not |less than|contains|contributes|percent|daily|the |this |these |made |phenyl|sodium caseinate is)/i;
const OPEN = /(?:\bless(?: of)?|% of|\bfollowing(?: ingredients)?|\beach of)\s*:?\s*$/i;
function parts(text) {
const split = deep => {
const out = [];
let depth = 0, s = 0, note = false, nest = [];
for (let i = 0; i <= text.length; i++) {
const c = text[i];
if (c && '([{'.includes(c)) { nest.push(OPEN.test(text.slice(s, i)) ? 0 : 1); depth += nest[nest.length - 1]; }
else if (c && ')]}'.includes(c)) depth -= nest.pop() || 0;
const stop = i === text.length || ('.;'.includes(c) && !(deep && depth) && !(text[i + 1] || '').trim());
if (stop || ((deep || !depth) && ',;'.includes(c) && !(c === ',' && /\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')))) {
const x = text.slice(s, i);
note = note || NOT_FOOD.test(x) || (/^\s*\*/.test(x) && (text[s - 1] === '.' || STAR.test(x)));
if (!note && /[A-Za-z]/.test(x)) out.push([s, i]);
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
const capsule = (a, l) => `<rect x="192.3" y="${(221 - 156 - l).toFixed(1)}" width="5.4" height="${l}" rx="2.7" transform="rotate(${(a * 360 / TAU).toFixed(1)} 195 221)"/>`;
function lead(a, word) {
word = word.toUpperCase();
const wide = z => [...word].reduce((n, c) => n + (SHAPE.caps[c] || 700), 0) / 1000 * z, BIG = Math.min(21, 21 * 344 / Math.max(1, wide(21)));
let size = BIG, w = wide(size) + 1;
const x = 195 + Math.sin(a) * 192, y = 221 - Math.cos(a) * 192, up = Math.cos(a) >= 0, right = Math.sin(a) >= -.001, level = up ? Math.min(33, y) : 433;
let turn = up && Math.abs(Math.cos(a)) > .02 ? x + Math.abs(y - level) * Math.abs(Math.tan(a)) * (right ? 1 : -1) : x, s, end;
turn = right ? Math.min(turn, 370) : Math.max(turn, 20);
const room = Math.max(374 - turn - 4, turn - 4 - 6);
if (!up && w > room) { size *= (room - 1) / (w - 1); w = room; }
if (turn + 4 + w <= 374.01) { s = turn + 4; end = s + w; } else if (up) { s = 374 - w; end = 374; } else s = end = turn - 4 - w;
const f = v => v.toFixed(1), d = up && s < turn - 4 ? `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}M${f(s)} ${f(level)}H${f(Math.max(end, turn))}` : `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}H${f(end)}`;
return `<path class="lead" pathLength="1" d="${d}"/><text data-a="${a.toFixed(3)}" x="${f(s)}" y="${f(level - 8)}" font-size="${f(size)}">${esc(word)}</text>`;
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
function barsOf(code) {
const L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' '), P = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ');
const R = x => x.replace(/./g, b => 1 - b), G = x => [...R(x)].reverse().join(''), d = [...code].map(Number);
const bits = '101' + d.slice(1, 7).map((x, i) => (P[d[0]][i] === 'L' ? L[x] : G(L[x]))).join('') + '01010' + d.slice(7).map(x => R(L[x])).join('') + '101';
let out = '';
for (const m of bits.matchAll(/1+/g)) out += `M${m.index} 0h${m[0].length}v60h-${m[0].length}Z`;
return `<svg class="bars" viewBox="0 0 95 60" preserveAspectRatio="none" fill="currentColor" aria-hidden="true"><path d="${out}"/></svg>`;
}
const SIGN = '<svg class="sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><path d="M12 12C9.9 9.1 8.2 7.8 6.2 7.8a4.2 4.2 0 0 0 0 8.4c2 0 3.7-1.3 5.8-4.2s3.8-4.2 5.8-4.2a4.2 4.2 0 0 1 0 8.4c-2 0-3.7-1.3-5.8-4.2Z"/></svg>';
const BRAND = () => `<div class="brandline"><a class="logo" href="${ROOT}" aria-label="Halal or Nah, start page"><svg class="mark" aria-hidden="true"><use href="#m-logo"/></svg><svg class="words" aria-hidden="true"><use href="#m-words"/></svg></a><a class="chip" href="${ROOT}pro/">${SIGN}<span>Get Pro</span></a></div>`;
const plainCode = n => n.replace(/^0+(?=\d{12}$)/, '');
const CREDIT = '<p class="small credit">Contains information from <a href="https://world.openfoodfacts.org/" target="_blank" rel="noopener">Open Food Facts</a>, which is made available here under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License (ODbL)</a>.</p>';
function lightUp(text, hits) {
let out = '', at0 = 0;
for (const h of [...hits].sort((a, b) => a.start - b.start)) if (h.start >= at0) { out += `${esc(text.slice(at0, h.start))}<mark>${esc(text.slice(h.start, h.end))}</mark>`; at0 = h.end; }
return out + esc(text.slice(at0));
}
const NOT_OURS = 'Automatic answer. We haven\u2019t checked this one ourselves yet.';
const askUrl = o => `${ROOT}ask/?${o.code ? `code=${o.code}` : 'paste=1'}${o.name ? `&name=${encodeURIComponent(o.name.slice(0, 80))}` : ''}`;
function placeOf(text, word, k, n) {
const [a, b] = parts(text)[k], [, head, rest] = text.slice(a, b).trim().match(/^([^([{]*)([\s\S]*)$/), is = /,| and |[^s\u2019']s$/i.test(word) ? 'are' : 'is';
const name = word[0].toUpperCase() + (word === word.toUpperCase() || word === word.toLowerCase() ? word.slice(1).toLowerCase() : word.slice(1));
if (head.toLowerCase().includes(word.toLowerCase()) || !rest) return `${name} ${is} ingredient ${k + 1} of ${n}.`;
const h = head.replace(/^.*?%\s*(?:or less\b\s*)?(?:of(?: the following)?\b)?/i, '').replace(/\s+/g, ' ').replace(/^[ :\u2013-]+|[ :\u2013-]+$/g, '').replace(/^(?:and|or) /i, '').toLowerCase();
return `${name} ${is} inside ingredient ${k + 1} of ${n}${h.length > 2 && h.length < 38 ? `: ${h}` : ''}.`;
}
function autoScreen(o, r) {
const a = GO[r.answer], where = parts(o.text), n = where.length, hits = [], at0 = new Map(), word = r.deciders[0] && r.deciders[0].start > -1 ? r.deciders[0].word : '';
for (const d of r.deciders) {
const k = where.findIndex(([s, e]) => s <= d.start && d.start < e);
if (k > -1) { if (!hits.includes(k)) hits.push(k); if (!at0.has(d.word.toLowerCase())) at0.set(d.word.toLowerCase(), k); }
else if (d === r.deciders[0]) break;
}
const m = main();
m.className = `answer auto is-${a}${o.back ? '' : ' fresh'}`;
page.classList.remove('two');
$$('.dock a').forEach(x => x.removeAttribute('aria-current'));
const title = o.name || (o.code ? `Barcode ${plainCode(o.code)}` : 'Your list');
document.title = `${title}: automatic answer | Halal or Nah`;
const day = o.date ? new Date(`${o.date}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const from = o.from ? `Ingredients from <a href="${esc(o.from.url)}" target="_blank" rel="noopener">${esc(o.from.label)}</a>, read ${day}.` : o.source === 'off' ? `Typed in by people at Open Food Facts.${day ? ` Last changed there on ${day}.` : ''}` : o.source === 'usda' ? `From the public food list of the US government${day ? `, ${day}` : ''}.` : o.sure ? 'The list you gave us and compared with your pack, read on this phone.' : 'The list you gave us, read on this phone.';
const seen = new Set(), why = r.deciders.filter(d => { const k = d.word.toLowerCase(); return !seen.has(k) && seen.add(k); }), long = o.text.length > 330;
const next = { halal: 'Good to go by its list. What else is in the cart?', haram: 'Leave it on the shelf and try the one next to it.', likely: 'Leave it on the shelf and try the one next to it.', depends: 'Take one with a clear answer, or ask us to check this one.' }[a];
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<p class="origin">Automatic answer</p><div class="stage">${outline(a, n, hits, word)}<div class="mid">${o.code ? `${barsOf(o.code)}<b>${plainCode(o.code)}</b>` : `<strong>${n}</strong><b>${n === 1 ? 'ingredient' : 'ingredients'} read</b>`}</div></div>
<h1 class="title" tabindex="-1"><span class="word">${letters(a)}<span class="vh">${SAY[a]}: </span></span><span class="name" translate="no">${litName(title, r.deciders)}${o.size ? `<span class="size">${esc(o.size)}</span>` : ''}</span></h1></div></header>
<div class="wrap body"><p class="why">${esc(r.line)}</p>${word && a !== 'halal' && hits.length ? `<p class="place">${esc(placeOf(o.text, word, hits[0], n))}</p>` : ''}${r.note ? `<p class="truth">${esc(r.note)}</p>` : ''}${o.differs ? '<p class="truth"><strong>Packs with this name differ.</strong> Scan the barcode of yours to be sure.</p>' : ''}
<details class="means"><summary>${NOT_OURS} <u>What does this mean?</u></summary><p>${SITE.MEANS[a]}</p><p>Automatic: worked out by our rules from ${o.source ? 'a public ingredient list' : 'the list you gave us'}. We have not read this pack ourselves.</p></details>
<div class="shortcuts keepit"><a href="#label-h" class="btn">${icon('type')}<span>Read label</span></a><button class="btn" type="button" data-share>${icon('share')}<span>Share</span></button></div>
<section class="label" aria-labelledby="label-h">${why.length ? `<h2>What decides it</h2><dl class="marked">${why.map(d => `<div><dt><mark>${esc(d.word)}</mark>${at0.has(d.word.toLowerCase()) ? `<span> Ingredient ${at0.get(d.word.toLowerCase()) + 1} of ${n}</span>` : ''}</dt><dd>${esc(d.why)}</dd></div>`).join('')}</dl>` : ''}<header><h${why.length ? 3 : 2} id="label-h">Ingredients</h${why.length ? 3 : 2}><p>Not read by us</p></header><p class="print${o.text.length > 560 ? ' long' : ''}${long ? ' cut' : ''}" id="print">${lightUp(o.text, r.deciders)}</p>${long ? `<button class="btn whole" type="button" data-whole-list aria-controls="print">Show all ${n} ingredients</button>` : ''}<div class="source"><p>${from} Your pack may differ. Trust your pack.</p>${o.source === 'off' ? `<a href="https://world.openfoodfacts.org/product/${o.code}" target="_blank" rel="noopener">See this entry</a>` : ''}</div></section>
<section class="part whatnow"><h2>What now?</h2><p class="soft">${next}</p><a class="btn main wide" href="${ROOT}scan/">${icon('bars')}<span>Scan the next one</span></a>${o.again ? '<button class="btn wide" type="button" data-again>Change the list</button>' : ''}<a class="btn wide" href="${askUrl(o)}">Ask us to check it</a>${a === 'halal' ? '' : `<a class="btn wide" href="${ROOT}swaps/">See certified halal swaps</a>`}<div class="keepit"><button class="btn" type="button" data-share>${icon('share')}<span>Share</span></button></div></section>
<p class="truth">This is a label check, not a halal certificate.</p>
${o.source ? `<p class="after"><a class="btn wide" href="${ROOT}label/${o.code ? `?n=${o.code}` : ''}"${o.name ? ` data-carry="${esc(o.name)}"` : ''}>My pack lists something else</a></p>` : ''}${o.source === 'off' || (o.from && /openfoodfacts\.org/.test(o.from.url)) ? CREDIT : ''}</div>${edge()}`;
if (o.source && a === 'halal') {
m.classList.add('reference');
$('.why', m).insertAdjacentHTML('afterend', '<p class="yourpack">Recipes change. Compare this list with your pack.</p>');
$('.whatnow .soft', m).textContent = 'Check the ingredients on your pack before you decide.';
}
Object.assign(m.dataset, { name: title, tell: `Is ${title} halal? Check the ingredient list on your pack for an automatic answer.` });
window.chips(m);
replay(m);
if (!o.back && o.key) jot({ code: o.key, name: o.name || (o.code ? title : YOURS), a, w: a === 'halal' ? '' : (r.deciders[0] || {}).word || '', to: o.to, ...(o.size && { size: o.size }), ...(!o.source && { text: o.text, sure: o.sure, ...(o.front && o.front !== o.name && { front: o.front }) }) });
window.seat(m);
useful(o.code || o.text);
if (!o.back) tip();
$('h1', m).focus({ preventScroll: true });
scrollTo(0, o.y || 0);
if (o.again) $('[data-again]', m).onclick = o.again;
}
function litName(name, ds) {
for (const d of ds) if (d.start < 0) { const i = name.toLowerCase().indexOf(d.word.toLowerCase()); if (i > -1) return `${esc(name.slice(0, i))}<mark>${esc(name.slice(i, i + d.word.length))}</mark>${esc(name.slice(i + d.word.length))}`; }
return esc(name);
}
const edge = () => `<aside class="cartbar" aria-label="Your cart"><button class="mycart" type="button" data-roll><b data-cart></b></button><a class="btn nextpack" href="${ROOT}scan/">${icon('bars')}<span>Next pack</span></a></aside>`;
const WHERE = `<figure class="where"><svg viewBox="0 0 340 124" aria-hidden="true"><rect class="bag" x="1" y="1" width="338" height="122" rx="16"/><g class="facts"><rect x="18" y="17" width="88" height="90" rx="3"/><path d="M25 42h74M25 57h74M25 68h50M25 79h74M25 90h58"/><path class="fat" d="M25 34h74"/><text x="25" y="29">Nutrition Facts</text></g><g class="list"><text x="136" y="41">INGREDIENTS:</text><path d="M258 36h48M136 54h158M136 68h170M136 82h92"/></g><path class="mark" d="M122 34V28a8 8 0 0 1 8-8h6M306 20h6a8 8 0 0 1 8 8v6M320 84v6a8 8 0 0 1-8 8h-6M136 98h-6a8 8 0 0 1-8-8v-6"/></svg><figcaption>Look on the back, by the nutrition facts.</figcaption></figure>`;
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500 10 17.500 19 7"/></svg>';
async function code(o0 = {}) {
const m = main(), asked = new URLSearchParams(location.search), n = gtin(asked.get('n') || ''), q = n ? '' : (asked.get('q') || '').trim().slice(0, 80), key = n || `name ${plain(q)}`;
if (!n && q.length < 3) return go(at('?find'), { replace: true, find: true });
let gone = false, stop = new AbortController(), turn = 0;
onLeave(() => { gone = true; stop.abort(); });
const step = ({ text }) => {
const list = $('.trail', m);
if (!list || $$('li', list).some(x => x.textContent === text)) return;
$$('li', list).forEach(x => { x.className = 'done'; });
list.insertAdjacentHTML('beforeend', `<li class="now"><i>${TICK}</i>${esc(text)}</li>`);
};
const wait = () => {
m.className = 'answer auto looking';
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<div class="stage"><svg class="ring" viewBox="0 0 390 440" aria-hidden="true"><circle class="thin" cx="195" cy="221" r="151"/><circle class="sweep" cx="195" cy="221" r="166" pathLength="48" stroke-dasharray=".16 .84"/></svg><span class="tour"></span><div class="mid">${n ? `${barsOf(n)}<b>${plainCode(n)}</b>` : icon('check')}</div></div><h1 class="title" tabindex="-1"><span class="name">${q ? `Looking up ${nm(q)}` : 'Looking it up for you'}</span></h1><ol class="trail" aria-live="polite"></ol><div class="btns hold"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn" type="button" data-list hidden>Scan its list</button></div></div></header>`;
step({ text: 'Checking our lists' });
$('[data-cancel]', m).onclick = () => { turn++; stop.abort(); if (history.state && history.state.in) history.back(); else go(ROOT, { replace: true }); };
$('[data-list]', m).onclick = () => { turn++; stop.abort(); type('Scan its ingredient list', 'You get the answer right away.', { again: look, name: q }); };
$('h1', m).focus({ preventScroll: true });
};
const type = (head, text, o = {}) => {
m.className = 'page typed';
m.innerHTML = `<header class="top"><div class="wrap">${BRAND()}<h1 tabindex="-1">${head}</h1><p class="lead">${text}</p></div></header><div class="wrap body">${WHERE}${LIST_FORM}${pro() ? '' : '<p class="soft after">This did not use a free check.</p>'}
<section class="part"><h2>${n ? `Barcode ${plainCode(n)}` : 'Or scan its barcode'}</h2><div class="btns stack">${o.again ? '<button class="btn wide" type="button" data-look>Look it up again</button>' : ''}<a class="btn wide" href="${ROOT}scan/">${icon('bars')}<span>${n ? 'Scan another one' : 'Scan a barcode'}</span></a>${n ? `<a class="btn wide" data-find href="${ROOT}?find">${icon('check')}<span>Search by name</span></a>` : ''}<a class="btn wide" href="${askUrl({ code: n, name: o.name })}">Ask us to check it</a></div></section>${similar(o.name)}${o.credit ? CREDIT : ''}</div>`;
window.chips(m);
listForm({ code: n, name: o.name, front: o.front });
if (o.again) $('[data-look]', m).onclick = o.again;
scrollTo(0, 0);
$('h1', m).focus({ preventScroll: true });
};
const similar = name => {
if (!finder || !name) return '';
const s = finder.find(name, 3).filter(it => plain(name).includes(it.tokens[0]));
return s.length ? `<section class="part"><h2>Similar ones we have checked</h2><p>Another flavor or size can have another list.</p><ul class="rows">${s.map(it => row(it)).join('')}</ul></section>` : '';
};
wait();
try { await index(); } catch (e) { }
if (gone) return;
const mine = n && finder && finder.byCode(n);
if (mine) { hold(mine.slug, n); return go(at(`is/${mine.slug}/${mine.loose.includes(n) ? `?n=${n}` : ''}`), { replace: true }); }
const takenBack = name => { const slug = finder && finder.taken(n, name); if (slug) go(at(`is/${slug}/`), { replace: true }); return !!slug; };
if (takenBack(q)) return;
const list = listOf, front = frontOf;
async function look() {
const mine = ++turn, over = () => gone || mine !== turn, began = Date.now();
stop = new AbortController();
wait();
const hold = () => { if (!over()) $('.hold', m).classList.add('on'); }, slow = [setTimeout(hold, 900), setTimeout(() => { if (!over()) $('[data-list]', m).hidden = false; }, 2500)];
const engine = await loadAuto().catch(() => null), had = kept().find(x => x.code === key);
const close = () => slow.forEach(clearTimeout);
if (over()) return close();
if (!engine) { close(); return type('No signal', 'We could not load what works out the answer. Try again when you have signal.', { again: look, name: q }); }
const read = f => answerOf(engine, f);
const young = had && had.source === 'look' && Date.now() - new Date(`${had.date}T00:00`) < 7 * 864e5;
let f = had && (o0.back || navigator.onLine === false || young) ? had : null, r = read(f);
if (!r.answer && n) { f = await engine.foodByBarcode(n, { own: true }); r = read(f); }
if (over()) return close();
if (!r.answer) {
hold();
const x = await engine.research({ sameOriginOnly: true, barcode: n, name: f ? front(f) : q, onStep: s => { if (!over()) step(s); }, signal: stop.signal });
if (over() || x.status === 'cancelled') return close();
const found = x.status === 'found' && { name: x.name, brand: x.brand, ingredients: x.ingredients, source: 'look', from: x.source, date: x.readOn > phoneDay() ? phoneDay() : x.readOn, whole: x.whole }, use = [found, had].find(y => y && read(y).answer);
if (!use) { close(); return nothing(x, f, engine); }
f = use; r = read(f);
}
close();
const { name, size } = f.title ? { name: f.title, size: f.size } : engine.cleanName(f.name, f.brand), text = list(f);
if (takenBack(`${front(f)} ${name}`)) return;
const keep = () => keepFood(key, f, name, size), to = `code/${location.search}`;
if (f.source === 'look') keep();
if (!mayAnswer(key)) { jot({ code: key, name: name || (n ? `Barcode ${plainCode(n)}` : q), a: '', to, ...(size && { size }) }); return offer({ replace: true }); }
count(key); keep();
const show = () => { if (!over()) autoScreen({ key, to, text, code: n, name, size, source: f.source, from: f.from, date: f.date, differs: asked.has('differs'), back: o0.back, y: o0.y }, r); };
if (o0.back) return show();
setTimeout(() => { if (!over()) move('land', show); }, Math.max(0, 620 - (Date.now() - began)));
}
function nothing(x, f, engine) {
const name = f ? f.title : x.name ? engine.cleanName(x.name, x.brand).name : q, off = x.status === 'offline', busy = x.status === 'busy';
const o = { name, front: f ? front(f) : [x.brand, x.name].filter(Boolean).join(' ') || q, credit: !f && !!x.name && !!x.source && /openfoodfacts/.test(x.source.url) }, who = name ? ` for <strong>${nm(name)}</strong>` : '';
if (off) { type('No signal', 'We can\u2019t look it up right now. The list on your pack works without signal.', { ...o, again: look }); const back = () => { const b = $('#paste'); if (b && !b.value.trim() && document.activeElement !== b) look(); }; addEventListener('online', back, { once: true }); onLeave(() => removeEventListener('online', back)); return; }
type('Scan its ingredient list', busy ? { tries: 'That was a lot at once. Try again in a minute. The list on your pack works right away.', time: `Looking it up took too long. The list on your pack works right away.` }[x.why] || 'We can\u2019t look it up right now. The list on your pack works right away.'
: x.status === 'found' ? `The list we found${who} is not clear enough for an answer. The one on your pack is all we need.` : `We couldn\u2019t find a list${who}. The one on your pack is all we need.`, { ...o, again: busy ? look : null });
}
look();
}
const LIST_FORM = `<form class="paste"><div class="over"><label for="paste">Type or scan the ingredient list</label><button class="tiny" type="button" data-paste hidden>Paste</button><button class="tiny" type="button" data-clear hidden>Clear</button></div><textarea id="paste" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${IOS ? 'Tap here twice, then choose Scan Text' : ANDROID ? 'Tap here, then the scan button of your keyboard' : 'Sugar, corn syrup, palm oil'}" aria-describedby="paste-how"></textarea>
<p class="hint" id="paste-how">${IOS ? 'Tap the box, tap it again, choose Scan Text. Then point at the list, with the word \u201cIngredients\u201d in view.' : ANDROID ? 'Tap the box, then the scan button of your keyboard. Then point at the list, with the word \u201cIngredients\u201d in view.' : 'Type the list, or paste it.'}</p>
<div class="list-photo"><button type="button" class="btn wide" data-image hidden>${icon('photo')}Read a label photo</button><input type="file" accept="image/*" hidden data-file><details><summary>Have a photo already?</summary><p>Open it in Photos. Select the ingredient text, copy it and paste it above. If your phone can’t select text, type the list.</p></details></div>
<p class="read" hidden></p><button class="btn main wide" type="submit">Get the answer</button><button class="btn wide" type="button" data-afresh hidden>${IOS || ANDROID ? 'Scan it again' : 'Start again'}</button><p id="paste-say" role="alert"></p></form>`;
function clear(el) {
const d = $('.dock'), v = window.visualViewport, end = Math.min(d && d.getClientRects().length ? d.getBoundingClientRect().top : innerHeight, v ? v.offsetTop + v.height : innerHeight);
const over = el.getBoundingClientRect().bottom + 14 - end;
if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function listForm(o) {
const form = $('.paste'), box = $('#paste'), say = $('#paste-say'), pasteB = $('[data-paste]', form), clearB = $('[data-clear]', form);
const choose = $('[data-image]', form), file = $('[data-file]', form);
const canPaste = !!(navigator.clipboard && navigator.clipboard.readText);
const tidy = () => { if (window.TextDetector && window.createImageBitmap) choose.hidden = !!box.value.trim(); clearB.hidden = !box.value.trim(); pasteB.hidden = !canPaste || !clearB.hidden; say.textContent = ''; };
const tell = t => { say.textContent = t; clear(say); };
const read = $('.read', form), yes = $('[type=submit]', form), afresh = $('[data-afresh]', form), asks = () => form.matches('.asks');
let was = null;
const words = () => {
const t = box.value.trim(), all = parts(t).map(([s, e]) => t.slice(s, e).replace(/^\s*(?:ingredients?|made of)\s*:\s*/i, '').trim()), gap = /([^,;]{2,40}?)\s*[,;]\s*[,;]/.exec(t), one = x => esc(x.length > 32 ? `${x.slice(0, 30).trim()}\u2026` : x);
read.innerHTML = all.length ? `<b>${all.length} ${all.length === 1 ? 'ingredient' : 'ingredients'}</b>${all.length > 1 ? `, from ${one(all[0])} to ${one(all[all.length - 1])}` : ''}.${gap ? ` <strong>Is a word missing after ${one(gap[1].trim())}?</strong>` : ''}` : '';
box.style.height = ''; box.style.height = `${box.scrollHeight + 8}px`;
};
const turned = () => { if (asks()) words(); };
addEventListener('resize', turned); onLeave(() => removeEventListener('resize', turned));
const askWhole = on => {
const h = $('h1'), lead = $('.lead'), tag = $('label', form);
if (on) { was = [h.innerHTML, lead.innerHTML, tag.textContent]; h.textContent = 'Did we get the whole list?'; lead.textContent = 'Compare it with your pack, from the first word to the last. A shiny spot can hide a word.'; tag.textContent = 'Tap a word to correct it'; }
else { [h.innerHTML, lead.innerHTML, tag.textContent] = was; box.style.height = ''; }
form.classList.toggle('asks', on); main().classList.toggle('compare', on); page.classList.toggle('two', on);
read.hidden = afresh.hidden = !on;
yes.textContent = on ? 'Yes, that\u2019s all of it' : 'Get the answer';
if (on) { words(); scrollTo(0, 0); h.focus({ preventScroll: true }); }
};
onLeave(() => page.classList.remove('two'));
afresh.onclick = () => { askWhole(false); $('.shots', form)?.remove(); box.value = ''; seenBy = false; had = 0; tidy(); note({ paste: '' }); box.focus(); };
let seenBy = false, had = 0;
box.oninput = e => { const n = box.value.length; if (!box.value.trim()) seenBy = false; else if (n - had > 12 && !/paste/i.test(e.inputType || 'paste')) seenBy = true; had = n; tidy(); if (asks()) words(); note({ paste: box.value }); };
clearB.onclick = () => { $('.shots', form)?.remove(); box.value = ''; tidy(); note({ paste: '' }); box.focus(); };
pasteB.onclick = async () => {
try { const x = await navigator.clipboard.readText(); if (x.trim()) { box.value = x; tidy(); note({ paste: x }); $('[type=submit]', form).focus({ preventScroll: true }); } else tell('There is nothing to paste yet.'); }
catch (e) { box.focus(); tell('Touch and hold the box, then tap Paste.'); }
};
const beside = (photo, blocks) => {
const l = document.createElement('ol'), lines = blocks.filter(x => x.boundingBox && x.boundingBox.width > 4);
l.className = 'shots';
if (lines.length === blocks.length) l.innerHTML = '<li class="say">Is every line right? Tap the words to correct them.</li>';
for (const x of lines.length === blocks.length ? lines : [null]) {
const li = document.createElement('li'), c = document.createElement('canvas'), b = x ? x.boundingBox : { x: 0, y: 0, width: photo.width, height: photo.height }, gap = x ? b.height * .3 : 0;
const left = Math.max(0, b.x - gap), top = Math.max(0, b.y - gap), w = Math.min(photo.width - left, b.width + 2 * gap), h = Math.min(photo.height - top, b.height + 2 * gap), k = Math.min(1, 1000 / w);
c.width = Math.round(w * k); c.height = Math.round(h * k);
c.getContext('2d').drawImage(photo, left, top, w, h, 0, 0, c.width, c.height);
li.append(c);
if (x) {
const word = document.createElement('textarea');
word.rows = 1; word.value = x.rawValue.trim(); word.spellcheck = false; word.setAttribute('aria-label', 'What this part says');
word.oninput = () => { box.value = $$('textarea', l).map(y => y.value.trim()).filter(Boolean).join(' '); tidy(); if (asks()) words(); note({ paste: box.value }); };
li.append(word);
}
l.append(li);
}
$('.shots', form)?.remove();
form.prepend(l);
$('label', form).textContent = 'The whole list';
box.addEventListener('input', () => { $$('textarea, .say', l).forEach(y => y.remove()); }, { once: true });
};
if (window.TextDetector && window.createImageBitmap) {
choose.onclick = () => file.click();
file.onchange = async () => {
const photo = file.files[0], before = box.value;
file.value = '';
if (!photo) return;
let bitmap;
choose.disabled = true;
try {
bitmap = await createImageBitmap(photo);
const blocks = (await new TextDetector().detect(bitmap)).filter(x => x.rawValue.trim());
const text = blocks.map(x => x.rawValue).join(' ').trim();
if (!text) throw new Error('empty');
if (!box.isConnected || before !== box.value || asks()) return;
box.value = text;
box.dispatchEvent(new Event('input'));
beside(bitmap, blocks);
seenBy = true;
box.focus();
tell('Compare every word with your pack before you continue.');
} catch {
if (box.isConnected) tell('Couldn’t read the photo. Try copying the words from Photos or type the list.');
} finally {
if (bitmap) bitmap.close();
choose.disabled = false;
}
};
}
loadAuto().catch(() => { });
let pending = false;
yes.onclick = e => { if (asks() && e.detail > 1) e.preventDefault(); };
form.onsubmit = async e => {
e.preventDefault();
if (pending) return;
pending = true;
const confirming = asks(), before = box.value;
const engine = await loadAuto().catch(() => null);
pending = false;
if (!box.isConnected || before !== box.value || confirming !== asks()) return;
if (!engine) return tell('We need signal once to work this out. Try again when you have some.');
const text = box.value.trim(), key = o.code || keyOfText(text), sure = confirming || cart().some(x => x.sure && x.text === text && x.code === key);
const r = engine.autoAnswer(text, o.front || o.name || '', { whole: sure || !seenBy }), to = `label/${o.code ? `?n=${o.code}` : ''}`;
if (!r.answer) { if (asks()) askWhole(false); box.focus({ preventScroll: true }); tell(r.line); return; }
if (!sure && (r.answer === 'HALAL' || !mayAnswer(key))) { box.blur(); pending = true; return move('on', () => { pending = false; if (box.isConnected && box.value === before) askWhole(true); }); }
if (!mayAnswer(key)) { jot({ code: key, name: o.name || YOURS, a: '', to, text, sure, ...(o.front && o.front !== o.name && { front: o.front }) }); return offer(); }
box.blur();
lastPaste = text;
count(key);
move('on', () => {
if (!box.isConnected) return;
const lines = $$('.shots li', form).map(x => [$('canvas', x), plain($('textarea', x)?.value)]).filter(x => x[1]);
autoScreen({ key, to, front: o.front, text, code: o.code, name: o.name, source: '', sure, again: () => { giveBack = text; carried = o.name || ''; go(location.href, { replace: true }); } }, r);
for (const d of $$('.marked dt', main())) {
const w = plain($('mark', d)?.textContent), at = lines.find(x => x[1].includes(w)) || lines.find(x => x[1].includes(w.split(' ')[0]));
if (w && at) d.nextElementSibling.prepend(at[0]);
}
});
};
let came = '';
try { came = sessionStorage.getItem('halal-or-nah label') || ''; sessionStorage.removeItem('halal-or-nah label'); } catch (e) { }
const keep = came || giveBack || (history.state && history.state.paste);
giveBack = '';
if (keep) box.value = keep;
tidy();
onLeave(() => { if (box.isConnected) lastPaste = box.value.trim(); });
return came;
}
function label() {
const name = carried || (history.state && history.state.name) || '';
carried = '';
if (name) { note({ name }); $('h1').textContent = name; $('.lead').textContent = 'Type or scan its ingredient list and get an automatic answer.'; }
$('.paste').outerHTML = LIST_FORM;
if (listForm({ name, code: gtin(new URLSearchParams(location.search).get('n') || '') })) $('.paste button[type=submit]').click();
}
let lastPaste = '', giveBack = '', carried = '';
const codeInAddress = () => { const m = location.hash.match(/^#pro=(.{1,90})$/); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return m[1]; } };
const getPro = n => (n === 1 ? 'Get Pro and see the answer' : n === 2 ? 'Get Pro and see both' : `Get Pro and see all ${n}`);
const priceLine = v => `${esc(v === 'year' ? SITE.PRO_YEAR_PRICE : SITE.PRO_MONTH_PRICE)}${SITE.PRO_RENEWS ? ` a ${v}` : ` for 1 ${v}`}, at Vaultra, our store`;
let drawPro = null;
const loadPro = onDemand('a/pro.dc92612efe.js', m => (drawPro = m.makePro({ $, $$, SITE, YOURS, askAgain, at, calm, cart, codeInAddress, copy, esc, getPro, index, loadAuto, loadRoll, longDay, main, nm, onLeave, page, phoneDay, priceLine, pro, pull, store, useCode, usedUp, waiting, workOut, get roll() { return roll; }, get finder() { return finder; } })));
function proPage(o) {
if (drawPro) return drawPro(o);
const m = main(), still = f => () => { if (main() === m) f(o); };
loadPro().then(still(o => drawPro(o)), () => setTimeout(still(proPage), 3000));
}
addEventListener('hashchange', () => {
if (!codeInAddress()) return;
if (main().dataset.kind === 'pro') { leaving.splice(0).forEach(f => f()); proPage(); } else go(at('pro/') + location.hash, { replace: true });
});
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
let fromPack = '', loadingBook;
function book() {
if (pages) return Promise.resolve(pages);
if (!loadingBook) loadingBook = take(set.bundle).then(b => pages || b.pages).finally(() => { loadingBook = null; });
return loadingBook;
}
async function pantry(o) {
const host = main(), from = fromPack;
fromPack = '';
let show;
try { ({show} = await import(at('a/pantry.01abc5f958.js'))); }
catch {
if (host.isConnected) { host.classList.add('all'); watchPictures(); }
return;
}
if (!host.isConnected) return;
show({host, $, $$, esc, nm, icon, share, said, onLeave, at, index, store, calm, note,
get saved() { return saved; }, get finder() { return finder; },
write(items) { saved = items; keepSaved(); }, mergeSaved, savedSay, book, loadPicture, from,
back: o.back || o.first});
}
const SCREENS = { home, answer, code, label, swaps: pantry, saved: pantry, words, ask, pro: proPage };
function pinLinks(root, address) {
for (const e of $$('img, a[href^="."], [data-big]', root)) {
const attr = e.tagName === 'A' ? 'href' : e.dataset.big ? 'data-big' : e.hasAttribute('src') ? 'src' : 'data-src';
const path = e.getAttribute(attr);
if (path) e.setAttribute(attr, new URL(path, address).href);
}
}
function enter(o = {}) {
if (o.first) pinLinks(main(), location.href);
const f = SCREENS[main().dataset.kind];
if (f) f(o);
}
async function take(name) {
const r = await fetch(at(name), { priority: 'low' });
if (!r.ok) throw new Error(r.status);
return r.json();
}
let opened = Date.now();
function renew() {
const m = main(), q = $('#q', m);
if (stale && m.dataset.kind === 'home' && !(q && q.value) && !m.matches('.searching, .filming') && !$('#sheet').open && (document.hidden || Date.now() - opened < 12000)) location.reload();
}
let busy = false;
async function freshen(tries = 4) {
if (busy) return;
busy = true;
let whole = false;
try {
const now = await fetch(at('version.json'), { cache: 'no-store' }).then(r => r.json());
if (now.v !== set.v) {
const [b, list] = await Promise.all([now.bundle, now.index].map(take));
if (now.app !== set.app || now.look !== set.look) stale = true;
if (!stale) { loadAuto.forget(); loadNames.forget(); }
pages = b.pages; useList(list); asked = Promise.resolve(finder); says = null;
Object.assign(set, now);
const p = pages[keyOf(location)] || pages['404'], m = main(), kind = m.dataset.kind, q = $('#q', m);
if (q && q.value) q.dispatchEvent(new Event('input'));
else if (/^(answer|held|home|shelf|swaps|saved)$/.test(kind) && document.activeElement !== q) {
const t = document.createElement('template');
t.innerHTML = `<main${p.a}>${p.m}</main>`;
window.ended(t.content);
const n = t.content.firstChild, looks = x => [x.dataset.answer, ...$$('.pick, .why, .packs, .packs-note, .variant, .forpack, .order, .truth, .label, .row, .swap', x).map(y => y.textContent)].join('|');
if (kind === 'saved' || looks(n) !== looks(m)) {
const was = m.dataset.answer;
draw(p, { keep: true });
if (was && was !== n.dataset.answer) $('.body', main()).prepend(said(p.k === 'answer' ? 'We just updated this answer.' : 'We took this answer down to check it again.'));
}
}
}
whole = true;
} catch (e) { }
busy = false;
renew();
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
} catch (e) { }
}
async function moved(to) {
try {
for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === ROOT) await r.unregister();
for (const k of await caches.keys()) if (k.startsWith('halal-or-nah')) await caches.delete(k);
} catch (e) { }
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
document.addEventListener('visibilitychange', () => { if (document.hidden) return renew(); opened = Date.now(); window.ended(); checkVersion(); askAgain(); });
addEventListener('online', checkVersion);
window.ready = 1;
enter({ first: true });
if (navigator.serviceWorker && navigator.serviceWorker.controller) checkVersion();
if (history.state && history.state.y) requestAnimationFrame(() => scrollTo(0, history.state.y));
if (cookieIds().length > saved.length) mergeSaved().then(n => { if (n) paintSave(); }).catch(() => {});
if (main().dataset.kind === 'home') index().catch(() => {});
const idle = window.requestIdleCallback || (f => setTimeout(f, 400));
const later = () => idle(() => {
(async () => {
const compact = $('style[data-compact]');
if (compact) {
if (!navigator.serviceWorker) return;
await navigator.serviceWorker.ready;
const shell = await (await caches.open('halal-or-nah ' + set.v)).match(at('shell.html'));
if (!shell) return;
const html = new DOMParser().parseFromString(await shell.text(), 'text/html');
compact.textContent = $('style', html).textContent.replaceAll('__ROOT__', ROOT);
$('body > .shapes').replaceWith($('.shapes', html));
compact.removeAttribute('data-compact');
}
const near = !pro() && (!window.free().left || waiting().length);
if (!pages) { const [b] = await Promise.all([book(), near && Promise.all([loadRoll(), loadPro()]).catch(() => {})]); if (!pages) pages = b; }
})().catch(() => {});
setTimeout(checkVersion, 1500);
askAgain();
const c = navigator.connection || {};
if (!c.saveData && !/2g/.test(c.effectiveType || '') && navigator.serviceWorker) navigator.serviceWorker.ready.then(async r => { const f = await index(); setTimeout(() => r.active && r.active.postMessage({ pics: [...f.items.map(x => x.pic).filter(Boolean), ...f.signs] }), 3000); }).catch(() => {});
}, { timeout: 2500 });
if (document.readyState === 'complete') later(); else addEventListener('load', later);
