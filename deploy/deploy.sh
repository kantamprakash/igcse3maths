#!/usr/bin/env bash
# Upload the site to the VPS and (re)start the container. Usage: ./deploy/deploy.sh
set -euo pipefail
HOST=root@189.72.181.68
CM="-o ControlMaster=auto -o ControlPath=/tmp/ssh-maths-%r@%h -o ControlPersist=60"
export RSYNC_RSH="ssh $CM"
DIR=/opt/maths-adventure
cd "$(dirname "$0")/.."
ssh $CM $HOST "mkdir -p $DIR/site"
rsync -az --delete site/ $HOST:$DIR/site/
rsync -az deploy/compose.yaml deploy/nginx.conf $HOST:$DIR/
ssh $CM $HOST "cd $DIR && docker compose up -d && docker exec maths-adventure nginx -s reload"
echo "Deployed → https://maths.tekworld.tech"
