for (let ctx of [CanvasRenderingContext2D, OffscreenCanvasRenderingContext2D]) {
    if (ctx.prototype.RarityColorFillText != undefined) break;
 
    ctx.prototype.RarityColorFillText = ctx.prototype.fillText;
    ctx.prototype.RarityColorStrokeText = ctx.prototype.strokeText;
    ctx.prototype.RarityColorFillRect = ctx.prototype.fillRect;
    ctx.prototype.RarityColorStroke = ctx.prototype.stroke;
    ctx.prototype.RarityColorFill = ctx.prototype.fill;
    ctx.prototype.RarityColorStrokeRect = ctx.prototype.strokeRect;
    ctx.prototype.RarityColorMeasureText = ctx.prototype.measureText;
    ctx.prototype.RarityColorDrawImage = ctx.prototype.drawImage;
    ctx.prototype.drawImage = function (image, ...args) {
        if(this.globalAlpha === .4){
            image.src = "https://v99--karma-slayers.moduengine.com/assets/legacy/65eda1913905abd0.png";
        }else if(this.globalAlpha !== 1){
        }
        return this.RarityColorDrawImage(image, ...args);
    };
}
