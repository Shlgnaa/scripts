push:
	git push 

test:
	npx jest

driver:
	node bin/addDriver.js > output.csv

getin:
	node bin/getIn.js > output

amount:
	node bin/amountUpd.js > output

coord:
	node bin/coordUpd.js > output

status:
	node bin/statusUpd.js > output

info:
	node bin/getCoinInfo.js > output

diff:
	node bin/getHighLowDiff.js > output
