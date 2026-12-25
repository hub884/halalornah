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
const foodByBarcode = (() => {
const OWN = {"shards": 5987, "v": "25535d"}; // null, or { shards, v }: how many files there are, and which edition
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
return async function foodByBarcode(digits) {
const code = gtin(digits) || inside(digits), all = { heard: true };
const food = code ? (await own(code, all)) || (await off(code, all)) : null;
foodByBarcode.why = food ? '' : !code ? 'number' : all.heard ? 'unknown' : navigator.onLine === false ? 'offline' : 'down';
return food;
};
})();
const SITE = {"FINAL_ADDRESS": true, "email": "thehalalornah@vaultra.us", "PRO_YEAR_PRICE": "$29.99", "PRO_MONTH_PRICE": "$4.99", "PRO_YEAR_URL": "https://vaultra.us/cart/68555359944781:1", "PRO_MONTH_URL": "https://vaultra.us/cart/68555359977549:1", "PRO_CODES": [], "FREE_A_DAY": 3, "SUPPORT_EMAIL": "thehalalornah@vaultra.us", "RING": {"caps": {" ": 200, "!": 300, "\"": 454, "#": 598, "$": 555, "%": 973, "&": 760, "'": 252, "(": 363, ")": 363, "*": 407, "+": 641, ",": 306, "-": 333, ".": 306, "/": 300, "0": 593, "1": 594, "2": 594, "3": 594, "4": 595, "5": 593, "6": 594, "7": 594, "8": 594, "9": 593, ":": 335, ";": 335, "<": 641, "=": 641, ">": 641, "?": 613, "@": 1000, "A": 723, "B": 720, "C": 732, "D": 738, "E": 682, "F": 620, "G": 802, "H": 752, "I": 299, "J": 601, "K": 722, "L": 589, "M": 869, "N": 752, "O": 792, "P": 680, "Q": 792, "R": 729, "S": 678, "T": 639, "U": 745, "V": 692, "W": 963, "X": 704, "Y": 697, "Z": 651, "[": 349, "\\": 300, "]": 349, "^": 641, "_": 517, "`": 226, "a": 578, "b": 607, "c": 570, "d": 607, "e": 582, "f": 323, "g": 606, "h": 600, "i": 265, "j": 263, "k": 567, "l": 265, "m": 888, "n": 600, "o": 612, "p": 607, "q": 607, "r": 378, "s": 555, "t": 339, "u": 599, "v": 545, "w": 794, "x": 570, "y": 545, "z": 518, "{": 393, "|": 252, "}": 393, "~": 641}, "halal": [3001, 688, 5], "haram": [3472, 688, 5], "depends": [5777, 688, 9], "likely": [3472, 1250, 15]}};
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
set.root = ROOT;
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
if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(40); // a browser refuses it before the first tap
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
let answering = null, tries = 0; // auto.js comes when somebody needs it; a browser never asks twice for a file that failed, so the next try has another address
const loadAuto = () => answering || (answering = import(at(set.auto) + (tries ? `?${tries}` : '')).then(m => m.makeAuto(findWords)).catch(e => { answering = null; tries++; throw e; }));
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
const wide = z => [...word].reduce((n, c) => n + (SHAPE.caps[c] || 700), 0) / 1000 * z, BIG = Math.min(21, 21 * 344 / Math.max(1, wide(21)));
let size = BIG, w = wide(size) + 1;
const x = 195 + Math.sin(a) * 192, y = 221 - Math.cos(a) * 192, up = Math.cos(a) >= 0, right = Math.sin(a) >= -.001, level = up ? Math.min(33, y) : 433;
let turn = up && Math.abs(Math.cos(a)) > .02 ? x + Math.abs(y - level) * Math.abs(Math.tan(a)) * (right ? 1 : -1) : x, s, end; // below the ring it drops straight down
turn = right ? Math.min(turn, 370) : Math.max(turn, 20);
const room = Math.max(374 - turn - 4, turn - 4 - 6);
if (!up && w > room) { size *= (room - 1) / (w - 1); w = room; } // below the ring the word has only one side of its line, so a long one gets smaller
if (turn + 4 + w <= 374.01) { s = turn + 4; end = s + w; } else if (up) { s = 374 - w; end = 374; } else s = end = turn - 4 - w;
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
const s = String(t || '').replace(/&(#?\w+);/g, (x, k) => signs[k.toLowerCase()] ?? x).replace(/[\u00ae\u2122\u00a9\u2120*]|\((?:r|tm|sm)\)|\[\w+\]|^discontinued[_\s:-]+/gi, ' ').replace(/,(?=\p{L})/gu, ', ').replace(/['\u2018\u00b4`]/g, '\u2019').replace(/\s+([,;:!?)]|\.(?!\d))/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,;:.|*-]+|[\s,;:|*-]+$/g, '');
const words = s.split(' '), loud = w => /\p{Lu}/u.test(w) && !/\p{Ll}/u.test(w);
const shouting = words.some(w => loud(w) && /\p{L}{4}/u.test(w) && !KEEP.has(w)), quiet = !/\p{Lu}/u.test(s);
const nice = (w, i) => {
const bare = w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '');
if (/^\d[\d.]*(?:oz|g|kg|ml|l|lb|lbs|ct|pk|cl)\.?$/i.test(bare)) return w.toLowerCase();
if (KEEP.has(bare) || (/\d/.test(bare) && !/\p{L}{4}/u.test(bare)) || !(quiet || (shouting && loud(w)))) return w; // B12 stays, 7-ELEVEN does not
const low = w.toLowerCase();
return i && LITTLE.has(low) ? low : low.replace(/(^|[-&/(."\u201c])(\p{L})/gu, (x, a, b) => a + b.toUpperCase()).replace(/^O\u2019\p{L}/u, x => x.toUpperCase());
};
const out = words.map(nice).join(' ').replace(/^\p{Ll}[\p{Ll}\u2019-]*(?= |$)/u, x => x[0].toUpperCase() + x.slice(1));
if (out.length <= 62) return out; // some makers write half the pack into the name: whole pieces of it, as many as fit
let short = '';
for (const x of out.match(/[^,;]+[,;]?/g) || []) { if ((short + x).length > 62) break; short += x; }
return short ? short.trim().replace(/[,;]$/, '') : `${out.slice(0, 60).replace(/[\s,;&(]+\S*$/, '')}\u2026`;
}
function fullName(name, brand) { // the brand only when the name does not say it already: Kellogg Apple Jacks, not Kellogg Apple Jacks, Kellogg Company US
const a = calmName(name), b = calmName(brand), says = plain(a), core = plain(b).replace(/( (?:company|co|inc|llc|ltd|corp|corporation|us|usa|foods?|brands?))+$/, ''), two = core.split(' ').slice(0, 2).join(' ');
return !a ? b : !b || /\b(?:company|inc|llc|ltd|corp|corporation)\b/.test(plain(b)) || ` ${says} `.includes(` ${core} `) || says.includes(plain(b)) || (core.includes(' ') && ` ${says} `.includes(` ${two} `)) ? a : `${a}, ${b}`;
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
const began = Date.now(), [[f, none], autoAnswer] = await Promise.all([foodByBarcode(n).then(x => [x, foodByBarcode.why]), loadAuto().catch(() => null)]);
clearTimeout(slow);
if (over()) return;
if (!autoAnswer) return type('No signal', 'We could not load what works out the answer. Try again when you have signal.', { again: look }); // only on a very first visit
if (!f && none === 'down') { // somebody did not answer: that says nothing about this barcode
return type('Can\u2019t look it up', 'The food list we ask is not answering right now. Type or scan the list from the pack: that works without it.', { again: look });
}
if (!f) {
const off = none === 'offline';
type(off ? 'No signal' : 'No list for this one', off ? 'We can\u2019t look up its ingredients right now. Type or scan the list from the pack: that works without signal.' : 'We couldn\u2019t find its ingredients. The list on the pack is all we need.', { again: off ? look : null });
if (off) { addEventListener('online', look, { once: true }); onLeave(() => removeEventListener('online', look)); }
return;
}
const name = fullName(f.name, f.brand), text = (f.ingredients || '').replace(/^(?:ingredients?|made of)\s*:\s*/i, '').trim();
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
loadAuto().catch(() => { /* asked again when it is needed */ });
form.onsubmit = async e => {
e.preventDefault();
const autoAnswer = await loadAuto().catch(() => null);
if (!box.isConnected) return;
if (!autoAnswer) return tell('We need signal once to work this out. Try again when you have some.');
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
$('[data-on] .h1', box).focus({ preventScroll: true });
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
if (now.auto !== set.auto && !stale) answering = null; // with the old app its own answer code goes on working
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
