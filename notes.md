Build ansible image

```bash
docker build -t ansibleimg .
```

Run ansible image

```bash
docker run --rm ansibleimg
```

Run ansible playbook

```bash
docker run --rm ansibleimg ansible-playbook my_playbook.yaml
```

```bash
docker run --rm ansibleimg ansible-playbook deploy_node.yaml
```

## Using compose

Run ansible image

```bash
docker compose up --build
```

Open a shell inside the container

```bash
docker compose run --rm ansible bash
```

Running playbook

```bash
docker compose run --rm ansible ansible-playbook my_playbook.yaml
```

Using default command in docker compose

```bash
docker compose run --build --rm ansible
```
