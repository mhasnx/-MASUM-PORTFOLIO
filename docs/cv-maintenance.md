# CV maintenance

## Regenerate the PDF

The source is [`cv.tex`](./cv.tex). Install a TeX distribution that includes
`pdflatex`. On Windows, download and install MiKTeX from
<https://miktex.org/download>, then reopen PowerShell and confirm the compiler
is available:

```powershell
pdflatex --version
```

From the repository root, compile twice:

```powershell
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=docs docs\cv.tex
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=docs docs\cv.tex
```

Run these commands from the repository root after installing MiKTeX or TeX
Live with `pdflatex`. The second pass resolves PDF links and references. Review
`docs\cv.pdf`, then copy the approved PDF into the static public directory:

```powershell
Copy-Item docs\cv.pdf public\cv.pdf
```

The public copy is served directly at `/cv.pdf`. The repository currently has
no CV PDF and this environment has no LaTeX compiler, so the download will
return 404 until the genuine PDF is generated, reviewed, and copied there.

## Add the reviewed static asset

The `/cv.pdf` download is a static public asset and does not use Supabase,
authentication, or signed URLs. After reviewing the generated PDF, copy it to
`public/cv.pdf`; visitors can then download it with a friendly filename. Do not
include an unreviewed or private CV.

The publication citation uses Crossref's IEEE DOI record for the title,
conference, year, and ten listed authors. A six-author list was previously
supplied, but its names and source are not available in the repository evidence
reviewed here. The current CV preserves the ten-author Crossref record, which
lists MD. Mahmudul Hassan sixth. Do not silently remove authors or replace this
record; reconcile the lists against the final IEEE record and the supplied
six-author source before changing the citation.
