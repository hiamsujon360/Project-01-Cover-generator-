function previewPage() {

    // collect input values
    const ids = [
        'expNo', 'expName', 'expDate',
        'subName', 'subCode', 'tech',
        'sem', 'stuName', 'stuRoll',
        'stuReg', 'tName', 'tDesig'
    ];

    const formData = {};

    ids.forEach(id => {
        const input = document.getElementById(id);
        formData[id] = input ? input.value : "";
    });

    // helper for updating preview text
    const setText = (id, value) => {
        const target = document.getElementById(id);
        if(target){
            target.innerText = value;
            target.style.paddingLeft = "10px";
            target.style.display = "inline-block";
        }
    };

    setText('pExpNo', formData.expNo);
    setText('pExpName', formData.expName);
    setText('pDate', formData.expDate);
    setText('pSubName', formData.subName);
    setText('pSubCode', formData.subCode);
    setText('pTech', formData.tech);
    setText('pStuTech', formData.tech);
    setText('pSem', formData.sem);
    setText('pStuName', formData.stuName);
    setText('pRoll', formData.stuRoll);
    setText('pReg', formData.stuReg);
    setText('pTName', formData.tName);
    setText('pTDesig', formData.tDesig);

    document.getElementById('inputForm').classList.add('hidden');
    document.getElementById('preview-container').classList.remove('hidden');

    window.scrollTo(0,0);
}

function backToEdit() {
    document.getElementById('inputForm').classList.remove('hidden');
    document.getElementById('preview-container').classList.add('hidden');
}

function refreshForm() {
    if(confirm("Clear all data?")){
        window.location.reload();
    }
}

function downloadPDF() {

    const cover = document.getElementById('cover-page-template');

    const options = {
        margin: 0,
        filename: "IMB_Cover_Page.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollY: 0
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] }
    };

    html2pdf().set(options).from(cover).save();
}

