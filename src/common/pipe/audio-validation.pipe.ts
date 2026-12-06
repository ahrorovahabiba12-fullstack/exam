import {
    BadRequestException,
    Injectable,
    PipeTransform,
} from '@nestjs/common';
import { extname } from 'path';

interface AudioFile {
    size: number;
    originalname: string;
    mimetype: string;
    buffer: Buffer;
}

@Injectable()
export class AudioValidationPipe
    implements PipeTransform<AudioFile | undefined> {

    private readonly allowedExtensions = [
        '.mp3',
        '.wav',
        '.ogg',
        '.m4a',
        '.webm',
    ];

    private readonly allowedMimeTypes = [
        'audio/mpeg',
        'audio/wav',
        'audio/ogg',
        'audio/mp4',
        'audio/webm',
        'audio/x-m4a',
    ];

    private readonly maxFileSize = 10 * 1024 * 1024;

    transform(file: AudioFile | undefined) {
        if (!file) {
            return file;
        }

        if (file.size > this.maxFileSize) {
            throw new BadRequestException(
                'Audio fayl hajmi 10 MB dan oshmasin',
            );
        }

        const extension = extname(file.originalname).toLowerCase();

        if (!this.allowedExtensions.includes(extension)) {
            throw new BadRequestException(
                'Faqat audio fayllarini yuboring',
            );
        }

        if (!this.allowedMimeTypes.includes(file.mimetype)) {
            throw new BadRequestException(
                'Audio fayl turi noto‘g‘ri',
            );
        }

        return file;
    }
}
