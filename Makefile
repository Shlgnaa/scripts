install: 
	install-deps

install-deps:
	npm ci

lint:
	npx eslint .

push:
	git push -u origin main

test:
	npx jest



