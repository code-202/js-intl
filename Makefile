.PHONY: help console

export PROJECT_DIRECTORY = $(shell pwd)
include ${PROJECT_DIRECTORY}/docker/.env
export USER = $(shell id -n -u)
export UID = $(shell id -u)
export GID = $(shell id -g)

build: docker/.env ## Build docker image for development
	docker build -t ${PROJECT_NAME}-console \
		--build-arg USER=${USER} \
		--build-arg UID=${UID} \
		--build-arg CONTAINER_SHELL=${CONTAINER_SHELL} \
		docker/

console: docker/.env ## Launch zsh in docker container
	docker run \
		--name=${PROJECT_NAME}-console \
		--volume=$(shell pwd):/srv \
		--volume=$${DEV}/.home-developer:/home/developer \
		--env=NODE_ENV=development \
		--workdir /srv \
		--interactive \
		--tty \
		--rm \
		${PROJECT_NAME}-console \
		${CONTAINER_SHELL}

run: ## Run CMD in running console container 
	docker exec \
		--workdir /srv \
		${PROJECT_NAME}-console \
		sh -c '$(subst ','\'',$(CMD))'

test-web: ## Launch nginx container
	docker run \
		--name=js-agent_webserver \
		--volume=$(shell pwd):/srv \
		--volume=./docker/conf/nginx_vhost.conf:/etc/nginx/conf.d/default.conf \
		--label traefik.enable=true \
        --label 'traefik.http.routers.${PROJECT_NAME}.rule=Host(`${DOMAIN}`)' \
        --label 'traefik.http.routers.${PROJECT_NAME}.tls=true' \
        --label 'traefik.http.routers.${PROJECT_NAME}.entrypoints=websecure' \
        --network ${TRAEFIK_NETWORK} \
		--workdir /srv \
		--interactive \
		--rm \
		nginx:stable-alpine

help:
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

.DEFAULT_GOAL := help
