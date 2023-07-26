push:
	git push 

test:
	npx jest

getin:
	node bin/getIn.js > output

getdiff:
	node bin/getDiff.js > output

parse:
	node bin/jsonParse.js > output	

info:
	node bin/getCoinInfo.js > output

diff:
	node bin/getHighLowDiff.js > output	

book:
	node bin/getOrderBook.js > output