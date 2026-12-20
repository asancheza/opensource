# Open Source

Catálogo de los proyectos open source de [asancheza](https://github.com/asancheza), con una apariencia inspirada en Kube Commander: diseño minimalista, temas claro y oscuro, tarjetas y estética de terminal.

**[Explorar el catálogo](https://alejandrosanchezacosta.com/opensource/)**

| Proyecto | Descripción | Web | Código |
| --- | --- | --- | --- |
| Kube HEC | Forwarder optimizado de logs a Splunk. | [Web](https://alejandrosanchezacosta.com/kube-hec/) | [GitHub](https://github.com/asancheza/kube-hec) |
| Kube Commander | Gestión de múltiples clusters de Kubernetes. | [Web](https://alejandrosanchezacosta.com/kube-commander/) | [GitHub](https://github.com/asancheza/kube-commander) |
| KubeGraph | Visualización gráfica de recursos y dependencias de Kubernetes. | [Web](https://alejandrosanchezacosta.com/kubegraph/) | [GitHub](https://github.com/asancheza/kubegraph) |
| CloudTidy | Limpieza de recursos en múltiples clouds. | [Web](https://alejandrosanchezacosta.com/cloudtidy/) | [GitHub](https://github.com/asancheza/cloudtidy) |
| Cloud Dojo | Simulador de laboratorios Cloud. | [Web](https://alejandrosanchezacosta.com/cloud-dojo/) | [GitHub](https://github.com/asancheza/cloud-dojo) |
| ArgoRun | Ejecución de workflows de Argo. | [Web](https://alejandrosanchezacosta.com/argorun/) | [GitHub](https://github.com/asancheza/argorun) |
| AgentDeck | Ejecución de agentes de IA en múltiples terminales compartiendo contexto. | [Web](https://alejandrosanchezacosta.com/agentdeck/) | [GitHub](https://github.com/asancheza/agentdeck) |
| Git Friendly | Para tener commits más bonitos y estructurados. | [Web](https://alejandrosanchezacosta.com/git-friendly/) | [GitHub](https://github.com/asancheza/git-friendly) |
| Podtui | Interfaz de terminal para gestionar contenedores Podman. | [Web](https://alejandrosanchezacosta.com/podtui/) | [GitHub](https://github.com/asancheza/podtui) |

## Desarrollo local

Sitio estático sin dependencias ni compilación. Desde la raíz del repositorio:

```sh
python3 -m http.server 8000
```

Abre <http://localhost:8000>. Las tarjetas y enlaces funcionan sin JavaScript; JavaScript añade filtros por categoría y cambio de tema. El tema inicial respeta la preferencia del sistema y el cambio manual dura hasta recargar la página.

## Publicación

GitHub Pages publica la raíz de la rama `main`. El archivo `.nojekyll` permite servir los archivos directamente.

El dominio `alejandrosanchezacosta.com` está configurado en el sitio principal `asancheza/asancheza.github.io`. Este sitio de proyecto hereda el dominio y se publica en `/opensource/`. No añadas un archivo `CNAME` aquí: el dominio pertenece al sitio principal. Los recursos locales usan rutas relativas para funcionar bajo esa subruta.

## Contribuir

Para actualizar el catálogo, modifica las tarjetas de `index.html` y la tabla de este README. Puedes proponer cambios mediante un issue o pull request. Para reportar problemas o contribuir a una herramienta, utiliza el repositorio de ese proyecto.

## Licencia

El código de este catálogo se distribuye bajo la [licencia MIT](LICENSE). No incluye el código de las herramientas enlazadas: cada proyecto conserva su propia licencia.
