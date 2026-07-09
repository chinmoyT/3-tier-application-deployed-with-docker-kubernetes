# notes-app Helm chart

## Prerequisite

The server reads its MongoDB connection string from a Secret that this chart does **not** create (so credentials never end up in `values.yaml` or git history). Create it once before installing:

```
kubectl create namespace notes-app-dev
kubectl create secret generic mongo-credentials \
  --namespace notes-app-dev \
  --from-literal=MONGODB_URI='<your MongoDB connection string>'
```

## Install

```
helm install notes-app ./helm/notes-app --namespace notes-app-dev
```

## Upgrade after changing values.yaml or templates

```
helm upgrade notes-app ./helm/notes-app --namespace notes-app-dev
```

## Uninstall

```
helm uninstall notes-app --namespace notes-app-dev
```

Note: this does not delete the `mongo-credentials` Secret or the `mongo-pvc` PersistentVolumeClaim (Helm leaves PVCs behind deliberately, to avoid accidental data loss). Delete them manually if you want a full clean-up:
```
kubectl delete pvc mongo-pvc -n notes-app-dev
kubectl delete secret mongo-credentials -n notes-app-dev
```
